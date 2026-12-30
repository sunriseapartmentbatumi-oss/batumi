-- Warstwa DB pod płatności (zaliczka i reszta) – BEZ bramki płatniczej i bez zmiany flow rezerwacji.
-- Stan płatności jest NIEZALEŻNY od reservations.status. Kwoty, terminy i reguły (zaliczka, terminy wpłat)
-- są nullable/konfigurowalne: D012–D014 pozostają Open, nic nie jest wpisane jako reguła biznesowa.
-- Walutę i łączną kwotę rezerwacji nadal niosą istniejące kolumny reservations.currency / total_amount_minor.
-- Migracja jest idempotentna (można uruchomić ponownie). Stosuje człowiek: najpierw staging (D072).

alter table public.reservations
  add column if not exists deposit_status text not null default 'not_required',
  add column if not exists balance_status text not null default 'not_required',
  add column if not exists deposit_amount_minor bigint,
  add column if not exists balance_amount_minor bigint,
  add column if not exists deposit_due_at timestamptz,
  add column if not exists balance_due_at timestamptz,
  add column if not exists deposit_paid_at timestamptz,
  add column if not exists balance_paid_at timestamptz,
  add column if not exists payment_method text,
  add column if not exists payment_note text;

alter table public.reservations drop constraint if exists reservations_payment_check;
alter table public.reservations add constraint reservations_payment_check check (
  deposit_status in ('not_required', 'pending', 'paid', 'refunded', 'failed')
  and balance_status in ('not_required', 'pending', 'paid', 'refunded', 'failed')
  and (deposit_amount_minor is null or deposit_amount_minor >= 0)
  and (balance_amount_minor is null or balance_amount_minor >= 0)
  and (deposit_status not in ('paid', 'refunded') or deposit_paid_at is not null)
  and (balance_status not in ('paid', 'refunded') or balance_paid_at is not null)
  and (payment_method is null or char_length(payment_method) <= 100)
  and (payment_note is null or char_length(payment_note) <= 500)
);

create index if not exists reservations_deposit_status_idx on public.reservations (deposit_status) where deposit_status <> 'not_required';
create index if not exists reservations_balance_status_idx on public.reservations (balance_status) where balance_status <> 'not_required';
create index if not exists reservations_deposit_due_idx on public.reservations (deposit_due_at) where deposit_status = 'pending';
create index if not exists reservations_balance_due_idx on public.reservations (balance_due_at) where balance_status = 'pending';

-- Księga wpłat i zwrotów (dopisywana, bez edycji i usuwania) – źródło prawdy; pola w reservations to stan zbiorczy
-- aktualizowany w tej samej transakcji przez record_reservation_payment (statusy pending/failed nie wynikają z samej księgi).
create table if not exists public.reservation_payments (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references public.reservations(id) on delete restrict,
  part text not null check (part in ('deposit', 'balance')),
  direction text not null check (direction in ('payment', 'refund')),
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null,
  method text check (method is null or char_length(method) <= 100),
  paid_at timestamptz not null,
  external_reference text check (external_reference is null or char_length(external_reference) <= 200),
  note text check (note is null or char_length(note) <= 500),
  recorded_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);

create index if not exists reservation_payments_reservation_idx on public.reservation_payments (reservation_id, paid_at);

alter table public.reservation_payments enable row level security;
revoke all on public.reservation_payments from anon, authenticated;
grant select on public.reservation_payments to authenticated;
drop policy if exists reservation_payments_admin_read on public.reservation_payments;
create policy reservation_payments_admin_read on public.reservation_payments for select to authenticated using (public.is_admin());

-- Jedyna ścieżka zapisu dla panelu. Dozwolone przejścia (zgodne z src/lib/payments/status.ts):
-- not_required → pending|paid, pending → paid|failed|not_required, failed → pending|paid, paid → refunded.
create or replace function public.record_reservation_payment(
  p_reservation_id uuid,
  p_part text,
  p_to text,
  p_amount_minor bigint default null,
  p_method text default null,
  p_paid_at timestamptz default null,
  p_reference text default null,
  p_note text default null
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  r public.reservations%rowtype;
  v_from text;
begin
  if not public.is_admin() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if p_part not in ('deposit', 'balance') then
    raise exception 'invalid part' using errcode = '22023';
  end if;
  select * into r from public.reservations where id = p_reservation_id for update;
  if not found then
    raise exception 'reservation not found' using errcode = 'P0002';
  end if;
  v_from := case p_part when 'deposit' then r.deposit_status else r.balance_status end;
  if not (
    (v_from = 'not_required' and p_to in ('pending', 'paid')) or
    (v_from = 'pending' and p_to in ('paid', 'failed', 'not_required')) or
    (v_from = 'failed' and p_to in ('pending', 'paid')) or
    (v_from = 'paid' and p_to = 'refunded')
  ) then
    raise exception 'invalid transition % -> %', v_from, p_to using errcode = '22023';
  end if;
  if p_to = 'paid' and r.status in ('cancelled', 'expired') then
    raise exception 'reservation not payable' using errcode = '22023';
  end if;
  if p_to in ('paid', 'refunded') and (p_amount_minor is null or p_amount_minor <= 0) then
    raise exception 'amount required' using errcode = '22023';
  end if;

  if p_to in ('paid', 'refunded') then
    insert into public.reservation_payments (reservation_id, part, direction, amount_minor, currency, method, paid_at, external_reference, note)
    values (r.id, p_part, case when p_to = 'paid' then 'payment' else 'refund' end, p_amount_minor, r.currency,
            nullif(btrim(p_method), ''), coalesce(p_paid_at, now()), nullif(btrim(p_reference), ''), nullif(btrim(p_note), ''));
  end if;

  if p_part = 'deposit' then
    update public.reservations set
      deposit_status = p_to,
      deposit_amount_minor = case when p_to = 'paid' then coalesce(deposit_amount_minor, p_amount_minor) else deposit_amount_minor end,
      deposit_paid_at = case when p_to = 'paid' then coalesce(p_paid_at, now()) else deposit_paid_at end,
      payment_method = coalesce(nullif(btrim(p_method), ''), payment_method),
      payment_note = coalesce(nullif(btrim(p_note), ''), payment_note)
    where id = r.id;
  else
    update public.reservations set
      balance_status = p_to,
      balance_amount_minor = case when p_to = 'paid' then coalesce(balance_amount_minor, p_amount_minor) else balance_amount_minor end,
      balance_paid_at = case when p_to = 'paid' then coalesce(p_paid_at, now()) else balance_paid_at end,
      payment_method = coalesce(nullif(btrim(p_method), ''), payment_method),
      payment_note = coalesce(nullif(btrim(p_note), ''), payment_note)
    where id = r.id;
  end if;
end;
$$;

revoke all on function public.record_reservation_payment(uuid, text, text, bigint, text, timestamptz, text, text) from public, anon;
grant execute on function public.record_reservation_payment(uuid, text, text, bigint, text, timestamptz, text, text) to authenticated, service_role;

notify pgrst, 'reload schema';
