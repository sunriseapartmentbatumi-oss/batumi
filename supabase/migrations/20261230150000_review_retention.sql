-- D147: wyłącznie opinie; terminy UTC, bez wpływu na rezerwacje i danych gości.
-- Published_on jest datą UTC. Termin publikacji to 24 miesiące kalendarzowe od tej daty.
alter table public.apartment_reviews
  add column if not exists retention_expires_at timestamptz generated always as (
    case when status = 'published'
      then ((published_on + interval '24 months') at time zone 'UTC')
      else (((created_at at time zone 'UTC') + interval '30 days') at time zone 'UTC')
    end
  ) stored;
create index if not exists apartment_reviews_retention_idx
  on public.apartment_reviews (retention_expires_at);

-- Nawet gdy harmonogram nie zadziała, wygasłe opinie są niedostępne publicznie.
drop policy if exists apartment_reviews_public_read on public.apartment_reviews;
create policy apartment_reviews_public_read on public.apartment_reviews
  for select to anon, authenticated using (status = 'published' and retention_expires_at > now());

-- Nie pozwalamy wznowić wygasłej opinii (również przez bezpośredni zapis API admina).
drop policy if exists apartment_reviews_admin_update on public.apartment_reviews;
create policy apartment_reviews_admin_update on public.apartment_reviews
  for update to authenticated using (public.is_admin() and retention_expires_at > now())
  with check (public.is_admin());

-- Nowe zgłoszenia zapisują wersję informacji uwzględniającą retencję.
alter table public.apartment_reviews alter column publication_notice_version
  set default 'review-2026-12-30.2';

create or replace function public.purge_expired_apartment_reviews()
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
declare
  deleted_count integer;
begin
  delete from public.apartment_reviews where retention_expires_at <= pg_catalog.now();
  get diagnostics deleted_count = row_count;
  delete from public.review_submission_limits
    where day < (pg_catalog.now() at time zone 'UTC')::date - 1;
  return deleted_count;
end;
$$;
revoke all on function public.purge_expired_apartment_reviews() from public, anon, authenticated;
grant execute on function public.purge_expired_apartment_reviews() to service_role;
