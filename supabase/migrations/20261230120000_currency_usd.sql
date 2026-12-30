-- Waluta rozliczeń = USD (decyzja Konrada 2026-12-30, D140; zamyka D012 w części waluty).
-- Zmienia wyłącznie wartość domyślną dla NOWYCH wierszy. Istniejące rezerwacje (testowe, w PLN) NIE są
-- przepisywane ani przeliczane – ich kwoty zostają bez zmian wraz z walutą, w której zostały zapisane.
-- Ustawienie apartamentu (properties.currency) przechodzi na USD, bo żadna cena PLN nie jest tam skonfigurowana
-- (cena = oferta 50 USD, D132). Migracja jest idempotentna.

alter table public.properties alter column currency set default 'USD';
alter table public.reservations alter column currency set default 'USD';

update public.properties set currency = 'USD' where currency = 'PLN';
