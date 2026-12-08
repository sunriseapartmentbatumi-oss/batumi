-- Reguły rezerwacji w konfiguracji apartamentu (properties):
--  * minimum_stay_nights już istnieje (min. 1); zmieniamy tylko domyślną wartość dla NOWYCH wierszy na 2
--    (propozycja D012 – Open; istniejący wiersz zachowuje obecną wartość, ustawia się ją w /admin/apartament),
--  * season_start / season_end: powtarzalny co roku zakres "MM-DD"; NULL/NULL = brak ograniczenia.
-- Twarda walidacja w create_pending_reservation (min_stay, season). Blokady terminów (calendar_blocks) działają niezależnie.
-- Idempotentna. Nie wpisuje żadnych wartości sezonu – to dane do ustawienia w panelu.

alter table public.properties
  add column if not exists season_start text,
  add column if not exists season_end text;

alter table public.properties alter column minimum_stay_nights set default 2;

alter table public.properties drop constraint if exists properties_season_check;
alter table public.properties add constraint properties_season_check check (
  (season_start is null and season_end is null)
  or (
    season_start is not null and season_end is not null
    and season_start ~ '^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$'
    and season_end ~ '^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$'
    and season_start <> season_end
  )
);

-- Pobyt mieści się w jednym oknie sezonu: przyjazd >= początek, wyjazd <= koniec (włącznie).
-- Początek > koniec (MM-DD) = sezon przez przełom roku. Odpowiednik isStayInSeason w src/lib/booking/rules.ts.
create or replace function public.stay_in_season(p_check_in date, p_check_out date, p_start text, p_end text)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  v_year int := extract(year from p_check_in)::int;
  y int;
  v_from date;
  v_to date;
begin
  if p_start is null or p_end is null then
    return true;
  end if;
  for y in v_year - 1 .. v_year loop
    v_from := to_date(y || '-' || p_start, 'YYYY-MM-DD');
    v_to := to_date((case when p_start > p_end then y + 1 else y end) || '-' || p_end, 'YYYY-MM-DD');
    if p_check_in >= v_from and p_check_out <= v_to then
      return true;
    end if;
  end loop;
  return false;
end;
$$;
revoke all on function public.stay_in_season(date, date, text, text) from public, anon, authenticated;
grant execute on function public.stay_in_season(date, date, text, text) to service_role;

-- Ta sama sygnatura co dotąd (13 arg.), więc 14-arg. wrapper z guest_locale dalej działa.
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
  p_hold_minutes integer
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_property uuid;
  v_min smallint;
  v_start text;
  v_end text;
  v_id uuid;
begin
  select id, minimum_stay_nights, season_start, season_end into v_property, v_min, v_start, v_end
    from properties order by created_at limit 1;
  if v_property is null then
    raise exception 'no_property' using errcode = 'P0001';
  end if;
  if p_check_out - p_check_in < v_min then
    raise exception 'min_stay' using errcode = 'P0001';
  end if;
  if not public.stay_in_season(p_check_in, p_check_out, v_start, v_end) then
    raise exception 'season' using errcode = 'P0001';
  end if;

  perform expire_stale_reservations();

  if exists (
    select 1 from calendar_blocks
    where property_id = v_property and blocked_during && daterange(p_check_in, p_check_out, '[)')
  ) then
    raise exception 'dates_unavailable' using errcode = 'P0001';
  end if;

  begin
    insert into reservations (
      reference, property_id, check_in, check_out, adults_count, children_count,
      guest_first_name, guest_last_name, guest_email, guest_phone, guest_message,
      terms_version, privacy_version, terms_accepted_at, hold_expires_at
    ) values (
      p_reference, v_property, p_check_in, p_check_out, p_adults, p_children,
      p_first_name, p_last_name, p_email, p_phone, p_message,
      p_terms_version, p_privacy_version, now(), now() + make_interval(mins => p_hold_minutes)
    ) returning id into v_id;
  exception when exclusion_violation then
    raise exception 'dates_unavailable' using errcode = 'P0001';
  end;
  return v_id;
end;
$$;
revoke all on function public.create_pending_reservation(text,date,date,smallint,smallint,text,text,text,text,text,text,text,integer) from public, anon, authenticated;
grant execute on function public.create_pending_reservation(text,date,date,smallint,smallint,text,text,text,text,text,text,text,integer) to service_role;

notify pgrst, 'reload schema';
