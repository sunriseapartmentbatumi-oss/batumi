-- Opinie publiczne: tylko zaakceptowane przez administratora. Bez e-maila, telefonu,
-- powiązania z rezerwacją lub surowego IP; nowe opinie zawsze czekają na moderację.
create table if not exists public.apartment_reviews (
  id uuid primary key default gen_random_uuid(),
  display_name text check (display_name is null or char_length(btrim(display_name)) between 1 and 40),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(btrim(body)) between 10 and 1500),
  locale text not null check (locale in ('pl','en','ru','uk','ka','es','tr','ar','de','he')),
  publication_notice_version text not null default 'review-2026-12-30',
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now(),
  published_on date,
  check ((status = 'published') = (published_on is not null))
);
create index if not exists apartment_reviews_status_idx on public.apartment_reviews (status, created_at desc);

alter table public.apartment_reviews enable row level security;
revoke all on public.apartment_reviews from public, anon, authenticated;
grant select (id, display_name, rating, body, locale, status, published_on) on public.apartment_reviews to anon;
grant select, delete on public.apartment_reviews to authenticated;
grant update (status, published_on) on public.apartment_reviews to authenticated;
grant select, insert, update, delete on public.apartment_reviews to service_role;

drop policy if exists apartment_reviews_public_read on public.apartment_reviews;
create policy apartment_reviews_public_read on public.apartment_reviews
  for select to anon, authenticated using (status = 'published');
drop policy if exists apartment_reviews_admin_read on public.apartment_reviews;
create policy apartment_reviews_admin_read on public.apartment_reviews
  for select to authenticated using (public.is_admin());
drop policy if exists apartment_reviews_admin_update on public.apartment_reviews;
create policy apartment_reviews_admin_update on public.apartment_reviews
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists apartment_reviews_admin_delete on public.apartment_reviews;
create policy apartment_reviews_admin_delete on public.apartment_reviews
  for delete to authenticated using (public.is_admin());

-- Pseudonim techniczny HMAC zmienia się codziennie i nie jest łączony z treścią opinii.
-- Liczniki ograniczają zapis również przy wielu instancjach Vercel; stare wygasają przy kolejnej próbie.
create table if not exists public.review_submission_limits (
  day date not null,
  bucket text not null check (bucket = 'global' or bucket ~ '^[0-9a-f]{64}$'),
  attempts integer not null check (attempts > 0),
  primary key (day, bucket)
);
alter table public.review_submission_limits enable row level security;
revoke all on public.review_submission_limits from public, anon, authenticated;
grant select, insert, update, delete on public.review_submission_limits to service_role;

create or replace function public.submit_apartment_review(
  p_bucket text, p_rating integer, p_display_name text, p_body text, p_locale text
) returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  today date := (pg_catalog.now() at time zone 'UTC')::date;
  network_count integer;
  total_count integer;
begin
  if p_bucket is null or p_bucket !~ '^[0-9a-f]{64}$' then
    return false;
  end if;
  -- Jeden krótki lock serializuje liczenie i zapis, bez wyścigu przy granicy limitu.
  perform pg_catalog.pg_advisory_xact_lock(229468301);
  delete from public.review_submission_limits where day < today - 1;
  select attempts into network_count from public.review_submission_limits where day = today and bucket = p_bucket;
  select attempts into total_count from public.review_submission_limits where day = today and bucket = 'global';
  if coalesce(network_count, 0) >= 3 or coalesce(total_count, 0) >= 100 then
    return false;
  end if;
  insert into public.apartment_reviews (display_name, rating, body, locale)
    values (nullif(btrim(p_display_name), ''), p_rating, btrim(p_body), p_locale);
  insert into public.review_submission_limits as limits (day, bucket, attempts)
    values (today, p_bucket, 1), (today, 'global', 1)
    on conflict (day, bucket) do update set attempts = limits.attempts + 1;
  return true;
end;
$$;
revoke all on function public.submit_apartment_review(text, integer, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_apartment_review(text, integer, text, text, text) to service_role;
