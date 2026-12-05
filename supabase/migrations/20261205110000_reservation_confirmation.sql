alter table public.reservations
  add column if not exists guest_locale text not null default 'pl' check (guest_locale in ('pl', 'en')),
  add column if not exists confirmation_email_sent_at timestamptz;

-- Zachowaj starsze API. Nowe wywołanie zapisuje także język gościa w tej samej transakcji.
create or replace function public.create_pending_reservation(
  p_reference text,
  p_check_in date,
  p_check_out date,
  p_adults smallint,
  p_children smallint,
  p_first_name text,
  p_last_name text,
  p_email text,
  p_phone text,
  p_message text,
  p_terms_version text,
  p_privacy_version text,
  p_hold_minutes integer,
  p_guest_locale text
) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  v_id uuid;
begin
  v_id := public.create_pending_reservation(
    p_reference, p_check_in, p_check_out, p_adults, p_children,
    p_first_name, p_last_name, p_email, p_phone, p_message,
    p_terms_version, p_privacy_version, p_hold_minutes
  );
  update public.reservations set guest_locale = p_guest_locale where id = v_id;
  return v_id;
end;
$$;

revoke all on function public.create_pending_reservation(text,date,date,smallint,smallint,text,text,text,text,text,text,text,integer,text)
  from public, anon, authenticated;
grant execute on function public.create_pending_reservation(text,date,date,smallint,smallint,text,text,text,text,text,text,text,integer,text)
  to service_role;

notify pgrst, 'reload schema';
