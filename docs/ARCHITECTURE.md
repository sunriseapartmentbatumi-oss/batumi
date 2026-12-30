# Batumi – ARCHITECTURE

## 1. Cel
Dokument definiuje odpowiedzialności komponentów dla zatwierdzonego stacku Next.js + TypeScript + Vercel + Supabase/PostgreSQL (stack potwierdzony przez Konrada 2026-11-24: D027). Jedna aplikacja obsługuje serwis treściowo-SEO (Faza A/B) i moduł rezerwacji (Faza C), patrz `PRODUCT.md`.

## 2. Widok systemu
```text
Browser
  ↓ HTTPS
Next.js / Vercel
  ├── Content/SEO layer (strony, przewodnik, FAQ, sitemap, robots, JSON-LD)
  ├── Consent + Analytics (GA4 po zgodzie)
  ├── Contact form handler (Route Handler, antyspam)
  ├── Public UI
  ├── Admin UI
  ├── Server Components
  ├── Server Actions / Route Handlers
  └── Payment Webhook (Faza C)
       ↓
Supabase
  ├── PostgreSQL
  ├── Auth
  ├── Storage
  └── Row Level Security

External
  ├── Payment Provider (Open: Stripe / Przelewy24)
  ├── Resend
  ├── GA4 / Search Console (po zgodzie cookies)
  └── WhatsApp / telefon (linki, bez integracji API)
```

## 3. Ownership logiki
| Odpowiedzialność | Odpowiedzialny komponent techniczny |
|---|---|
| UI i routing | Next.js App Router |
| Walidacja requestu | Next.js + Zod |
| Authentication admina | Supabase Auth |
| Authorization | RLS + kontrola serwerowa |
| Publiczna dostępność | bezpieczny widok/RPC PostgreSQL |
| Finalna kontrola dostępności | PostgreSQL |
| Concurrency / double booking | PostgreSQL GiST/exclusion constraint |
| Booking transaction | PostgreSQL RPC |
| Pricing orchestration | backend + PostgreSQL snapshot |
| Payment orchestration | Next.js server |
| Payment source of truth | zweryfikowany webhook |
| E-mail | Resend |
| Hold expiration | leniwie w PostgreSQL (`hold_expires_at`, D063) + schedule co 2 h porządkujący |
| Zdjęcia | Supabase Storage (publikowane: next/image, WebP/AVIF, srcset) |
| Treści strony i przewodnika | pliki MDX/TS w repozytorium z frontmatter (data aktualizacji, źródła, status faktów) – D040 |
| Metadane SEO, sitemap, robots, canonical, breadcrumbs, OG | Next.js Metadata API / route handlers |
| Dane strukturalne | komponenty JSON-LD generowane wyłącznie z potwierdzonych danych (D058) |
| Zgoda cookies | komponent klienta + zapis wyboru w cookie pierwszej strony |
| Analityka | GA4 ładowane warunkowo po zgodzie; zdarzenia „potwierdzona rezerwacja” emitowane po `CONFIRMED` |
| Formularz kontaktowy | Route Handler + Zod + ochrona antyspamowa + rate limiting; wysyłka przez Resend; trwałe przechowywanie zapytań: Open (D053) |

## 4. Granice zaufania
Przeglądarka jest niezaufana. Nie wykonuje krytycznych mutacji bez walidacji serwerowej. `SUPABASE_SERVICE_ROLE_KEY`, klucze płatności i Resend nigdy nie trafiają do klienta. Publiczny anon key wymaga skutecznego RLS.

## 5. Booking flow
1. Next.js pobiera bezpieczne dane dostępności.
2. Użytkownik wybiera zakres i liczbę gości.
3. Serwer waliduje request.
4. Funkcja PostgreSQL w transakcji sprawdza blokady i kolizje, utrwala snapshot ceny oraz tworzy `PENDING_PAYMENT` z `hold_expires_at`.
5. Backend tworzy płatność u operatora.
6. Operator wysyła webhook do Route Handler.
7. Route Handler weryfikuje podpis i idempotency key.
8. Aktualizacja płatności i potwierdzenie rezerwacji zachodzą atomowo lub poprzez bezpieczną funkcję DB.
9. Resend wysyła potwierdzenia.

## 6. Wygasanie hold
Wygasanie hold: leniwe (D063) oraz Vercel Schedule co 2 h `wygasanie-rezerwacji` (`/api/cron/wygasanie-rezerwacji`, `expire_stale_reservations` przez service_role, zdarzenie `cron_expire`); dalsze schedules: dzienne przypomnienia (D083) oraz powiadomienia dla administratora – `oczekujace-rezerwacje` (dzienny przegląd oczekujących, 02:00 w Batumi) i `statystyki-miesieczne` (ostatni dzień miesiąca); parametry i opis: KOMUNIKACJA-Z-GOSCIEM (H4, H5). Każdy hold ma `hold_expires_at`; rezerwacja `pending_payment` z `hold_expires_at` w przeszłości jest traktowana jako wygasła. Idempotentna funkcja PostgreSQL zmienia przeterminowane `PENDING_PAYMENT` na `EXPIRED` i zapisuje zdarzenie; jest wywoływana leniwie: przy odczycie dostępności/rezerwacji, przy zapisie oraz przed utworzeniem nowej rezerwacji. Implementacja musi być bezpieczna wobec równoległego webhooka płatności. Przy wzroście ruchu można dodać harmonogram (Vercel Pro, GitHub Actions schedule lub pg_cron).

Stan implementacji: `expire_stale_reservations()` jest wywoływana przed utworzeniem rezerwacji i w liście rezerwacji admina; `get_unavailable_ranges()` ignoruje przeterminowane holdy bez zmiany danych. RPC `create_pending_reservation(..., p_hold_minutes)` (czas blokady: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md) §1, D109) działa w jednej transakcji i polega na constraincie `reservations_no_active_overlap`.

## 6a. Stan implementacji (2026-11-24)

- i18n (PL bez prefiksu, EN pod `/en`): dwa root layouty (`src/app/(pl)/layout.tsx`, `src/app/en/layout.tsx`) ustawiają `<html lang>`; strony to cienkie opakowania na wspólne widoki `src/components/views/*` z parametrem `locale`; hreflang przez `alternates()`; sitemap zawiera oba języki. Szczegóły: `docs/HANDOVER.md` §6b.
- Publiczne: `/`, `/rezerwacja` (formularz bez płatności, server action + zod, zapis przez `service_role` tylko serwerowo), `sitemap.xml`, `robots.txt` (indeksacja tylko `VERCEL_ENV=production`), baner STAGING poza produkcją.
- Admin (D080): pulpit z licznikami statusów i przyjazdami/wyjazdami (14 dni), lista rezerwacji z filtrami (status, zakres dat, szukanie po numerze/nazwisku/e-mailu), szczegóły `/admin/rezerwacje/[id]`, eksport CSV `/admin/rezerwacje/export` (prefiks `'` przed `=`,`+`,`-`,`@`), kalendarz miesięczny `/admin/kalendarz` (rezerwacje + blokady, własny kod). Bez migracji; wszystko przez sesję admina i RLS.
- Admin: `/admin` (Supabase Auth, `admin_profiles`/`is_admin()`, middleware + `requireAdmin()`), apartament i udogodnienia, rezerwacje (zmiana statusu wg dozwolonych przejść), blokady, `/admin/diagnostyka`. Zapisy admina idą przez sesję użytkownika i RLS, nie przez `service_role`.
- Migracje: `initial_schema`, `create_reservation_rpc`, `bootstrap_admin`. Typy: `src/types/database.ts` (ręcznie utrzymywane).
- Gość: po wysłaniu formularza potwierdzenie (numer `BAT-XXXXXXXX`, status „oczekuje na potwierdzenie”, koniec blokady, podsumowanie); `/rezerwacja/status` – sprawdzenie po numerze + e-mailu przez server action (service_role tylko serwerowo, jednolity komunikat „nie znaleziono”, limiter 10 prób/10 min/IP w pamięci instancji – best effort, `noindex`).
- Odporność formularza (D081): ukryte pole-pułapka (`website`, cicha odmowa – bot dostaje zwykłe potwierdzenie, nic się nie zapisuje), minimalny czas wypełnienia 3 s (`form_started`; zbyt szybkie = ogólny błąd), limiter 8 prób/10 min/IP w pamięci instancji (best effort), walidacja zod po stronie serwera. Zdarzenia (`recordEvent`) trafiają best effort do opcjonalnej tabeli `app_events`; `/admin/diagnostyka` pokazuje metryki, ostatnie błędy i test e-maila.
- Przypomnienia (D083; Vercel Schedules, nie Cron Jobs): `vercel.json` `schedules.przypomnienia` → `/api/cron/przypomnienia` (Bearer `CRON_SECRET`, porównanie w stałym czasie), potwierdzone rezerwacje z przyjazdem w ciągu `REMINDER_DAYS_BEFORE` dni (wartości domyślne: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md)), alert dla gospodarza `HOST_ALERT_DAYS_BEFORE`, znacznik `reminder_sent_at` (migracja `20261125120000`), wysyłka tylko przy `GUEST_EMAIL_ENABLED` i własnej domenie; status w `/admin/diagnostyka`.
- Kopia danych (D082): `/admin/kopia` + `/admin/backup` (JSON całość / CSV per tabela, whitelist tabel, `requireAdmin`, sesja admina + RLS). Potwierdzenie po ręcznej zmianie statusu na `confirmed`: `buildGuestConfirmationEmail` i `sendGuestEmail`. Język gościa jest zapisywany w rezerwacji. Wysyłka wymaga `GUEST_EMAIL_ENABLED=true`, nadawcy z własnej zweryfikowanej domeny i migracji z polami potwierdzenia. Wysyłkę zapisuje `confirmation_email_sent_at`.
- Po zapisaniu zgłoszenia właściciel otrzymuje e-mail przez Resend i SMS przez Twilio, gdy skonfigurowano te kanały. SMS zawiera numer zgłoszenia i daty pobytu. Błędy dostawców są raportowane niezależnie od zapisu rezerwacji.
- Logowanie błędów: `src/lib/diagnostics.ts` (`[db-error]`, `[validation-error]`, `[action-error]`, `[config-error]`).
- Nie zaimplementowane: płatności i webhook (D011 Open), ceny i opłaty (decyzje Open), panel cen/zdjęć, analityka i zgoda cookies, treści z rejestru faktów.

## 7. Środowiska
- Local: lokalny Next.js i lokalny Supabase CLI.
- Preview: Vercel Preview + nieprodukcyjny Supabase/secrets.
- Production: Vercel Production + produkcyjny Supabase i produkcyjne integracje.

Production i Preview nie współdzielą sekretów ani endpointów webhook.

## 8. Deployment
Pull Request → lint/typecheck/test/build (GitHub Actions CI). Jeden projekt Vercel: gałąź `staging` wdraża się jako Preview pod `test-sunrise-batumi.vercel.app` (domena przypięta do gałęzi `staging`, Preview env vars → Supabase staging). Po akceptacji PR `staging` → `main` (wymagany recenzent, zielone CI) merge do `main` wdraża **produkcję** (`sunrise-batumi.vercel.app`, Production env vars → Supabase production). Merge do `main` = publikacja, więc zatwierdzają go wyłącznie Robert lub Konrad po jawnym potwierdzeniu w prompcie/czacie (D033, D068). Do czasu publikacji treści środowiska mają `noindex` i brak własnej domeny. Migracje niekompatybilne wstecz używają expand-and-contract.

## 9. Obserwowalność
Minimum: błędy aplikacji, błędy webhooków, nieudane płatności, liczba wygasłych holdów oraz błędy e-mail. Nie logować PII ani payloadów zawierających dane kart.

## 10. Warstwa treści i SEO
- Renderowanie: treści publiczne jako Server Components/statyczne (SSG/ISR), pełna treść i nawigacja dostępne bez JavaScript.
- Każda strona definiuje `title`, `description`, `canonical`, OG i breadcrumbs z jednego modelu specyfikacji (`SEO-CONTENT.md` §3).
- Build produkcyjny kończy się błędem, jeśli treść zawiera `[DO POTWIERDZENIA]` lub fakt o statusie innym niż `potwierdzone` (D029).
- Strony wymagające aktualnych danych (cennik/dostępność) nie są publikowane bez źródła danych na żywo (D032, D051).

## 11. Zgoda cookies i analityka
- Skrypty niekonieczne (GA4) ładowane po zgodzie; odmowa jest równie łatwa jak akceptacja; zgodę można cofnąć.
- Zdarzenia: `click_phone`, `click_whatsapp`, `submit_contact_form`, `begin_booking`, `booking_confirmed`. `booking_confirmed` jest wysyłane po potwierdzeniu serwerowym, nie na podstawie powrotu z operatora płatności. Parametry bez PII.
- Search Console: weryfikacja i przesłanie sitemap dopiero po publikacji za zgodą.

## 12. Zasady zmian
Nowy komponent/integracja lub zmiana ownershipu logiki wymaga aktualizacji tego dokumentu i, jeśli jest decyzją architektoniczną, `DECISIONS.md`.
