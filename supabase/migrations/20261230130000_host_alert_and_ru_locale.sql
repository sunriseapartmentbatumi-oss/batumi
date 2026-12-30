-- Alert dla gospodarza przed przyjazdem (idempotencja crona) + język gościa RU (harmonogram: docs/KOMUNIKACJA-Z-GOSCIEM.md).
-- Migracja idempotentna.
alter table public.reservations add column if not exists host_alert_sent_at timestamptz;

create index if not exists reservations_host_alert_due_idx
  on public.reservations (check_in)
  where status = 'confirmed' and host_alert_sent_at is null;

alter table public.reservations drop constraint if exists reservations_guest_locale_check;
alter table public.reservations
  add constraint reservations_guest_locale_check check (guest_locale in ('pl', 'en', 'ru'));
