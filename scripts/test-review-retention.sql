-- Test wyłącznie w świeżej, izolowanej bazie deweloperskiej po obu migracjach.
-- Nie uruchamiać na STAGING ani produkcji. Wszystkie dane testowe są wycofane.
begin;
do $$
begin
  if exists (select 1 from public.apartment_reviews) or exists (select 1 from public.review_submission_limits) then
    raise exception 'Test wymaga pustej, izolowanej bazy';
  end if;
end $$;
insert into public.apartment_reviews (display_name,rating,body,locale,status,created_at,published_on) values
('expired_pending',4,'local isolated test','pl','pending',now()-interval '30 days 1 second',null),
('active_pending',4,'local isolated test','pl','pending',now()-interval '29 days',null),
('expired_rejected',4,'local isolated test','pl','rejected',now()-interval '31 days',null),
('active_rejected',4,'local isolated test','pl','rejected',now()-interval '29 days',null),
('expired_published',4,'local isolated test','pl','published',now()-interval '25 months',((now() at time zone 'UTC')::date - interval '24 months')::date),
('active_published',4,'local isolated test','pl','published',now()-interval '25 months',((now() at time zone 'UTC')::date - interval '23 months')::date);
insert into public.review_submission_limits values
((now() at time zone 'UTC')::date - 2,'global',1),((now() at time zone 'UTC')::date,'global',1);
set local role anon;
do $$
begin
  if (select array_agg(display_name order by display_name) from public.apartment_reviews) is distinct from array['active_published']::text[] then
    raise exception 'RLS ujawniło wpis inny niż aktywny opublikowany';
  end if;
  begin
    perform public.purge_expired_apartment_reviews();
    raise exception 'Anonimowy użytkownik może uruchomić usuwanie';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
set local role service_role;
do $$
begin
  if public.purge_expired_apartment_reviews() <> 3 then
    raise exception 'Niepoprawna liczba usuniętych opinii';
  end if;
  if public.purge_expired_apartment_reviews() <> 0 then
    raise exception 'Czyszczenie nie jest idempotentne';
  end if;
  if (select array_agg(display_name order by display_name) from public.apartment_reviews)
    is distinct from array['active_pending','active_published','active_rejected']::text[] then
    raise exception 'Usunięto aktywną opinię lub pozostawiono wygasłą';
  end if;
  if (select count(*) from public.review_submission_limits) <> 1 then
    raise exception 'Niepoprawna retencja liczników';
  end if;
end $$;
reset role;
rollback;
