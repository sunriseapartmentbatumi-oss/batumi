# SETUP – uruchomienie środowiska i CI/CD (runbook)

> **Dotyczy `staging`.** Sekcje §6i (płatności – DB) i §6j (min. noce i sezon) opisują migracje i funkcje obecne na `staging`; na `main` (Production) kodu ani migracji jeszcze nie ma do czasu promocji.

Dla: Konrad (konfiguracja), Robert (wiedza, jak to działa). Zasady: D034 (bez wydatków bez zgody), D057 (żadnych sekretów w repozytorium), D068 (merge do `main` = publikacja, tylko po zatwierdzeniu przez Roberta lub Konrada).

Konta zakłada Konrad samodzielnie. Agent/automatyzacja nie zakłada kont, nie kupuje domen i nie wdraża na produkcję.

## 0. Najważniejsze ostrzeżenia (stan na 2026-11-24)

| Temat | Fakt | Źródło | Decyzja |
|---|---|---|---|
| Vercel Hobby a użycie komercyjne | Plan Hobby wolno używać „wyłącznie do użytku osobistego lub niekomercyjnego”. Projekt jest na razie hobbystyczny (D062 Accepted); przy komercjalizacji wrócić do decyzji. | https://vercel.com/legal/terms (sekcja Hobby Plan, aktualizacja 2026-10-19) | D062 |
| Vercel Hobby – limity | m.in. 1 mln wywołań funkcji, 100 GB transferu; po przekroczeniu funkcja bywa niedostępna przez 30 dni. | https://vercel.com/docs/plans/hobby, https://vercel.com/docs/limits/fair-use-guidelines | D062 |
| Vercel Schedules na Hobby | Co najmniej co 15 min, okno jittera 15 min (Cron Jobs są deprecated; migracja: `schedules` w `vercel.json`). Jedyne zadanie: dzienne przypomnienia o zameldowaniu (D083); wygasanie hold nadal leniwe przez `hold_expires_at` (D063). | https://vercel.com/docs/schedules/migrate-from-cron-jobs | D063 |
| Supabase Free | Pauzowanie projektu po 7 dniach niskiej aktywności; ok. 500 MB bazy, 1 GB plików, 2 aktywne projekty. | https://supabase.com/docs/guides/platform/free-project-pausing, https://supabase.com/pricing | D064 |

Wniosek: projekt jest na razie hobbystyczny, więc darmowe plany wystarczają (D062, D063 Accepted). Przy komercjalizacji wróć do D062 i D064 (pauzowanie Supabase, Open).

## 1. Model środowisk (D068)

| Środowisko | Projekt Vercel | Gałąź | Supabase | Wdrożenie |
|---|---|---|---|---|
| Production | `sunrise-batumi` (domena docelowa `sunriseapartmentbatumi.pl`; pomocniczo `sunrise-batumi.vercel.app`) | `main` | projekt Supabase produkcyjny | automatyczne po merge do `main` = publikacja |
| Staging (Preview) | ten sam projekt `sunrise-batumi` | `staging` | projekt Supabase staging | automatyczne po merge do `staging`; domena `test.sunriseapartmentbatumi.pl` (pomocniczo `test-sunrise-batumi.vercel.app`) |

Jeden projekt Vercel; staging to wdrożenie Preview gałęzi `staging` z przypiętą domeną.

Domyślny przepływ: **wszystkie zmiany idą PR-ami do `staging`**; promocja `staging` → `main` (publikacja) tylko na wyraźne życzenie Roberta lub Konrada. Szczegółowo: zmiany → PR do `staging` → test na stagingu → PR `staging` → `main`, zatwierdzany przez Roberta lub Konrada po jawnym potwierdzeniu w prompcie/czacie (D033). Agenci AI nie mergują do `main`.

## 2. Kroki ręczne Konrada (checklista)

Nic z tego nie robi agent; żadnych kosztów bez zgody Roberta (D034).

GitHub:
- [x] Gałąź `staging` istnieje (utworzona z `main`); nowe PR-y kieruj do `staging`. Repozytorium nie ma auto-merge – PR merguje człowiek po zielonym CI.
- [ ] Settings → Branches → reguła dla `main`: wymagany Pull Request, min. 1 recenzent (Robert/Konrad), wymagane zielone CI (`checks`), zakaz force-push.
- [ ] Opcjonalnie lżejsza reguła dla `staging` (wymagane CI).

Vercel – jeden projekt `sunrise-batumi`:
- [ ] Settings → Git: Production Branch = `main` (bez zmiany nazwy projektu).
- [ ] Settings → Domains → Add `test-sunrise-batumi.vercel.app` → **Connect to Git Branch** = `staging` (po utworzeniu gałęzi `staging`).
- [ ] Settings → Environment Variables: osobne wartości dla **Production** (Supabase produkcyjny, osobne sekrety i webhooki) i **Preview** (Supabase staging; ewentualnie tylko dla gałęzi `staging`).
- [ ] Settings → Deployment Protection → **Vercel Authentication: wyłącz dla Preview**, aby Robert wchodził na staging bez konta Vercel (strona ma `noindex`; nie wkładaj do stagingu danych wrażliwych).
- [ ] Jeśli domena `test-sunrise-batumi.vercel.app` jest zajęta, wybierz inną i zaktualizuj dokumentację.

Supabase:
- [ ] Dwa osobne projekty: staging i production (D065). `SUPABASE_SERVICE_ROLE_KEY` tylko po stronie serwera (bez `NEXT_PUBLIC_`).

Domena docelowa (decyzja Konrada): `https://sunriseapartmentbatumi.pl` – podawana gościom (Production); `https://test.sunriseapartmentbatumi.pl` = staging; `*.vercel.app` tylko pomocniczo do testów. Na Production ustaw `NEXT_PUBLIC_APP_URL=https://sunriseapartmentbatumi.pl` (bez niej kod i tak używa tej domeny przy `VERCEL_ENV=production`, `src/lib/site-url.ts`); na staging `https://test.sunriseapartmentbatumi.pl`. Zakup/DNS tylko za zgodą (D034, D066); DNS w Vercel → Settings → Domains.

## 3. Ostrzeżenia dot. darmowych planów (stan na 2026-11-24)

| Temat | Fakt | Źródło | Decyzja |
|---|---|---|---|
| Vercel Hobby a użycie komercyjne | Plan Hobby wolno używać „wyłącznie do użytku osobistego lub niekomercyjnego”. Projekt jest na razie hobbystyczny; przy komercjalizacji wrócić do planu/hostingu. | https://vercel.com/legal/terms (sekcja Hobby Plan, aktualizacja 2026-10-19) | D062 |
| Vercel Hobby – limity | m.in. 1 mln wywołań funkcji, 100 GB transferu; po przekroczeniu funkcja bywa niedostępna przez 30 dni. | https://vercel.com/docs/plans/hobby, https://vercel.com/docs/limits/fair-use-guidelines | D062 |
| Vercel Schedules na Hobby | Min. co 15 min (jitter 15 min). Jedyne zadanie: dzienne przypomnienia (D083); wygasanie hold leniwe. | https://vercel.com/docs/schedules/migrate-from-cron-jobs | D063 |
| Supabase Free | Pauzowanie po 7 dniach niskiej aktywności; ok. 500 MB bazy, 1 GB plików, 2 aktywne projekty. | https://supabase.com/docs/guides/platform/free-project-pausing, https://supabase.com/pricing | D064 |

Uwaga: Supabase Free pozwala na 2 aktywne projekty na organizację – staging + production mieszczą się dokładnie w limicie.

## 4. CI

`.github/workflows/ci.yml` – przy każdym PR oraz pushu do `main` i `staging`: lint, typecheck, test, build. Nie wymaga sekretów i niczego nie wdraża. Wdrożeniami zajmuje się integracja Git Vercel (podgląd PR, staging z `staging`, produkcja z `main`).

## 5. Publikacja produkcyjna

Wykonuje Robert lub Konrad, po jawnym potwierdzeniu w prompcie/czacie (D033):
1. Zmiany zmergowane do `staging` i sprawdzone na `test-sunrise-batumi.vercel.app`.
2. Otwórz PR `staging` → `main`; recenzent zatwierdza, CI jest zielone, merge.
3. Vercel (Production) wdraża automatycznie z `main` – to jest publikacja.
4. Rollback: Vercel → Deployments → poprzednie wdrożenie → Instant Rollback, albo revert merge na `main`.

## 6. Lokalnie

```bash
cp .env.example .env.local   # uzupełnij lokalnie
npm install
npm run dev                  # http://localhost:3000
npm run lint && npm run typecheck && npm run test && npm run build
```

Wymagany Node.js 20.9+ (CI używa 22).

## 6a. Migracje bazy (Supabase)

Schemat opisuje `docs/DATA-MODEL.md`. **Migracje są automatyczne** (integracja Supabase z GitHubem): pliki z `supabase/migrations/*.sql` stosują się w kolejności wersji przy merge do `staging` (projekt Supabase staging/Preview) i do `main` (produkcja). Nie ma ręcznego uruchamiania SQL ani w Preview, ani w produkcji (D072, zaktualizowana 2026-12-30). Człowiek nie wkleja migracji w SQL Editor; sprawdza tylko wynik (Supabase → Database → Migrations, check „Supabase Preview” na PR). Blokady wygasają przez `hold_expires_at` (D063).

**Zasady dla autora zmian:** tylko nowe pliki (nie edytuj istniejących), idempotentne (`if not exists`, `create or replace`), bo przy błędzie integracja pokazuje go w checku PR. Po zmianie funkcji, jeśli API zgłasza brak funkcji, `notify pgrst, 'reload schema';` można dopisać w samej migracji. Opcjonalnie (zalecenie, nie bramka): przed release `staging` → `main` zrobić kopię danych produkcji (`/admin/kopia` lub backup Supabase).

Ręczne CLI nie jest wymagane; poniższe kroki (`supabase db push`) służą tylko do lokalnej diagnostyki i **nie** są częścią procesu wdrożenia:
1. `npm i -g supabase` (lub `npx supabase`), `supabase login`.
2. `supabase link --project-ref <ref projektu staging>` → `supabase db push`.
3. Sprawdź w Dashboard → Table Editor, że tabele istnieją i mają włączone RLS.
4. Po akceptacji powtórz dla projektu produkcyjnego (`supabase link --project-ref <ref produkcji>` → `supabase db push`).
5. Klucze: `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publiczne) oraz `SUPABASE_SERVICE_ROLE_KEY` (**tylko serwer**, bez `NEXT_PUBLIC_`) ustaw w Vercel osobno dla Production i Preview. Nigdy nie commituj wartości (D034, D057).

Druga migracja (`..._create_reservation_rpc.sql`) dodaje funkcje używane przez formularz rezerwacji (tylko `service_role`). Opcjonalny e-mail: `RESEND_API_KEY`, `BOOKING_NOTIFY_EMAIL`, `BOOKING_FROM_EMAIL` w Vercel (bez nich powiadomienie jest pomijane).

Po zmianie schematu zaktualizuj `src/types/database.ts` (`supabase gen types typescript`) w tym samym PR.

## 6b. Panel administracyjny i pierwszy admin

Panel: `/admin` (logowanie e-mail + hasło przez Supabase Auth, bez publicznej rejestracji). Dostęp mają tylko użytkownicy z aktywnym wierszem w `admin_profiles`. Zapisy idą przez sesję zalogowanego admina i RLS (`is_admin()`); `service_role` nie jest używany w panelu.

**Przed pierwszym użyciem na stagingu** zastosuj migracje (§6a), w tym `..._create_reservation_rpc.sql` używaną przez formularz rezerwacji.

Pierwszy admin (raz na staging i raz na production): migracja `20261124150000_bootstrap_admin.sql` automatycznie nadaje rolę admina użytkownikowi o e-mailu `sunriseapartmentbatumi@gmail.com` (backfill, jeśli już istnieje, oraz trigger przy tworzeniu konta). Hasła nie ma w repozytorium.
1. Zastosuj migracje (§6a) na danym środowisku.
2. Supabase → Authentication → Users → **Add user** (e-mail powyżej, **ustaw hasło** i zaznacz *Auto Confirm User*) – to zalecana ścieżka, bo domyślny wbudowany SMTP Supabase ma bardzo niski limit wiadomości i maile z zaproszeniem/resetem bywają blokowane. **Invite user** / magic link używaj tylko jeśli maile dochodzą. Trigger doda wpis w `admin_profiles`.
3. Authentication → Sign In / Providers: wyłącz **Allow new users to sign up**.
4. Authentication → URL Configuration: **Site URL** i **Redirect URLs** ustaw na adres środowiska (staging: `https://test-sunrise-batumi.vercel.app`, production: `https://sunrise-batumi.vercel.app`), inaczej linki z zaproszeń/resetu hasła nie zadziałają.
5. Wejdź na `/admin/login`. Najpierw zapisz dane apartamentu (Apartament → „Utwórz apartament"); bez tego formularz rezerwacji i blokady nie zadziałają.

Inny admin: dodaj użytkownika w Auth i wstaw wiersz ręcznie: `insert into admin_profiles (user_id) select id from auth.users where email = '...';`.

## 6c. Diagnostyka

Gdy formularz rezerwacji zwraca błąd: zaloguj się do `/admin/diagnostyka` – pokazuje, które zmienne środowiskowe są ustawione (bez wartości), host Supabase, istnienie wiersza `properties` i funkcji z migracji, wraz z podpowiedzią naprawy. Szczegóły błędów baz danych są w logach serwera Vercel (Logs → szukaj `[db-error]` lub `[config-error]`); logi nie zawierają danych gości ani kluczy.

Dodatkowo `/admin/diagnostyka` zawiera: przycisk „Wyślij testowy e-mail” (wynik także przy braku zmiennych), metryki (rezerwacje z ostatnich 7/30 dni; zapisy, błędy walidacji/zapisu, zablokowane boty i konwersja z dziennika zdarzeń) oraz listę ostatnich błędów.

**Opcjonalna migracja `20261125100000_app_events.sql`** tworzy tabelę `app_events` (zdarzenia techniczne: rodzaj, operacja, kody błędów/nazwy pól – bez danych osobowych; zapis tylko przez service_role, odczyt tylko admin). Stosuje się automatycznie wraz z pozostałymi migracjami. Bez niej aplikacja działa, a diagnostyka pokazuje komunikat o braku dziennika; błędy są wtedy tylko w Vercel Logs (`[db-error]`, `[validation-error]`, `[action-error]`, `[bot-blocked]`, `[rate-limited]`, `[email-error]`). Wbudowane opcje Vercela: **Logs** (logi serwera) i **Analytics** (ruch; włączane w projekcie Vercel, opcjonalne).

## 6d. Zmienne środowiskowe (komplet)

| Zmienna | Gdzie | Uwagi |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Vercel Production i Preview (osobno) | publiczne; ustawiają, z którą bazą łączy się środowisko |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel Production i Preview (osobno) | **tylko serwer**, bez `NEXT_PUBLIC_`; używany wyłącznie przez formularz rezerwacji |
| `NEXT_PUBLIC_APP_URL` | Vercel | bazowy adres (sitemap) |
| `GUEST_EMAIL_ENABLED` | Vercel (opcjonalnie) | `true` włącza wiadomości do gości z własnej zweryfikowanej domeny: mail „zgłoszenie przyjęte” po zapisie rezerwacji (G1) i potwierdzenie po akceptacji (G2; wymaga też migracji opisanej w §6e). |
| `RESEND_API_KEY`, `BOOKING_NOTIFY_EMAIL`, `BOOKING_FROM_EMAIL` | Vercel Production i Preview (obecnie te same wartości) | wszystkie trzy wymagane do wysyłki, bez któregokolwiek e-mail jest pomijany; `BOOKING_FROM_EMAIL` w formacie `Nazwa <adres>` |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_MESSAGING_SERVICE_SID`, `BOOKING_NOTIFY_SMS_TO` | Vercel po stronie serwera (opcjonalnie) | Potrzebne do alertów SMS. Odbiorca to prywatny numer właściciela w formacie E.164. |

Po zmianie zmiennych w Vercel wymagany jest redeploy. Brak zmiennych płatności (D011 Open). Zmienne schedules (przypomnienia i wygasanie): `CRON_SECRET` (wymagany do uruchomienia) i `REMINDER_DAYS_BEFORE` oraz `HOST_ALERT_DAYS_BEFORE` (opcjonalne; domyślne wartości i sposób zmiany: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md)) – patrz §6g.

## 6e. Powiadomienia e-mail i SMS

- **Po nowym zgłoszeniu** Resend wysyła e-mail do właściciela, a Twilio wysyła SMS, jeśli skonfigurowano te kanały. SMS obejmuje numer zgłoszenia i daty pobytu. Błędy dostawców nie cofają zapisu rezerwacji. [API SMS Twilio](https://www.twilio.com/docs/messaging/api/message-resource)
- **Zaraz po zapisie zgłoszenia** (przy `GUEST_EMAIL_ENABLED=true`) gość dostaje mail „zgłoszenie przyjęte” (G1, katalog: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md)) w języku formularza (PL/EN/RU, inne → EN): to prośba oczekująca, po potwierdzeniu przyjdzie mail ze szczegółami. Nie wymaga migracji; błąd wysyłki nie cofa rezerwacji i trafia do `app_events` (`email_error`), a duplikatom zapobiega klucz idempotencji Resend.
- **Po kliknięciu „Potwierdź”** gość otrzymuje e-mail z datami pobytu i kontaktem do Roberta. Panel zapisuje czas przekazania wiadomości do Resend i pozwala ponowić próbę przy błędzie. Resend rozpoznaje ponowienia po kluczu idempotencji. Jeśli dostawca przyjął e-mail, a zapis znacznika w bazie się nie powiódł, należy sprawdzić wiadomość w Resend przed ponowieniem. [Idempotencja w Resend](https://resend.com/docs/dashboard/emails/idempotency-keys)
- **Uruchomienie.** Migracja `20261205110000_reservation_confirmation.sql` stosuje się automatycznie (D072). Następnie ustawia zweryfikowaną domenę w `BOOKING_FROM_EMAIL` oraz `GUEST_EMAIL_ENABLED=true`. Nadawca testowy z `resend.dev` umożliwia wysyłkę wyłącznie na adres konta Resend. Dla SMS należy skonfigurować usługę Messaging Service oraz zmienne z §6d. Po zmianach zmiennych wykonuje się ponowne wdrożenie.
- **Odbiór.** Złóż testowe zgłoszenie z własnym adresem na stagingu. Sprawdź 48-godzinną blokadę, alerty właściciela i potwierdzenie po zatwierdzeniu terminu. Status doręczenia sprawdź w Resend lub Twilio. Panel Diagnostyka pokazuje gotowość zmiennych i schematu oraz techniczne błędy wysyłek.

Strona statusu gościa (`/rezerwacja/status`) nie wymaga nowej migracji ani zmiennych; korzysta z `SUPABASE_SERVICE_ROLE_KEY`. Test: złóż rezerwację, zapisz numer, sprawdź status z tym samym e-mailem oraz z błędnym (powinno być „nie znaleziono”).

Ulepszenia panelu (pulpit, filtry, szczegóły, CSV, kalendarz) nie wymagają nowej migracji. Nie ma jeszcze historii statusów ani notatek do zmian statusu – wymagałyby nowej migracji (nowa tabela/kolumna; stosuje się automatycznie po merge).

## 6f. Kopia zapasowa danych (D082)

- **Z panelu:** `/admin/kopia` – pełna kopia JSON (rezerwacje, blokady, apartament, udogodnienia) i CSV poszczególnych tabel (admin-only; CSV z ochroną przed formułami). Plik zawiera dane osobowe gości – trzymaj go bezpiecznie.
- **Częstotliwość (zalecenie):** raz w tygodniu oraz przed każdą migracją/większą zmianą; wersja produkcyjna po pierwszych realnych rezerwacjach – częściej.
- **Supabase:** plan Free nie daje automatycznych kopii z odtwarzaniem [DO POTWIERDZENIA aktualne limity planu w dashboardzie Supabase]; pełny zrzut bazy: `pg_dump` z connection string (Dashboard → Database) lub eksport z dashboardu. Eksport z panelu nie obejmuje użytkowników Auth ani funkcji/migracji (te są w repo).
- **Odtwarzanie:** dane z JSON/CSV importuje człowiek ręcznie (SQL Editor / Table Editor); nie ma automatycznego importu.

## 6g. Cron przypomnień o zameldowaniu (D083)

- **Co robi:** raz dziennie (`vercel.json` → `schedules.przypomnienia`, `GET`, 06:00 UTC ≈ 10:00 w Batumi; start w oknie jittera do 15 min na Hobby) endpoint `/api/cron/przypomnienia` wysyła mail do gości **potwierdzonych** rezerwacji (potwierdza administrator w `/admin`), których przyjazd jest w ciągu `REMINDER_DAYS_BEFORE` dni (wartość domyślna: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md) §1) i którym jeszcze nie wysłano przypomnienia. Po udanej wysyłce ustawia `reminder_sent_at` (brak duplikatów); błąd jednej wiadomości nie przerywa pętli. Mail jest w języku gościa (`guest_locale`: PL/EN/RU, inne → EN). Ten sam przebieg wysyła **alert dla gospodarza** (e-mail `BOOKING_NOTIFY_EMAIL` + SMS wg §6e, jeśli skonfigurowany) o potwierdzonych rezerwacjach z przyjazdem w ciągu `HOST_ALERT_DAYS_BEFORE` dni, znacznik `host_alert_sent_at`; działa niezależnie od `GUEST_EMAIL_ENABLED`. Rezerwacja potwierdzona później niż próg dostaje wiadomości przy najbliższym przebiegu crona, nigdy przed potwierdzeniem.
- **Wysyła tylko** gdy `GUEST_EMAIL_ENABLED=true` i `BOOKING_FROM_EMAIL` z własnej zweryfikowanej domeny (§6e); inaczej nic nie wysyła i nic nie oznacza.
- **Migracja (automatyczna, D072):** `supabase/migrations/20261125120000_reservation_reminder.sql` (kolumna `reminder_sent_at`). Wymagana, zanim cron zacznie działać. Do alertu dla gospodarza i języka RU: `20261230130000_host_alert_and_ru_locale.sql` (`host_alert_sent_at`, `guest_locale` ∈ pl/en/ru); przed nią alert zwraca błąd w odpowiedzi crona (przypomnienia dla gości działają), a gość RU zapisuje się jako EN.
- **Zmienne (Vercel → Preview i Production):** `CRON_SECRET` – dowolny długi losowy ciąg (Vercel dołącza go automatycznie jako `Authorization: Bearer`; bez niego endpoint zwraca 401); `REMINDER_DAYS_BEFORE` i `HOST_ALERT_DAYS_BEFORE` – opcjonalnie (wartości domyślne: KOMUNIKACJA-Z-GOSCIEM §1). Ten sam `CRON_SECRET` obsługuje schedule wygasania (niżej).
- **Uwaga (Preview/staging):** Schedules (w odróżnieniu od dawnych Cron Jobs) mogą działać także na Preview, ale nowy schedule na gałęzi Preview startuje jako **nieaktywny** (włączenie ręczne w Vercel → Schedules; nie włączaj na stagingu z prawdziwymi adresami). Dodatkowo endpoint pomija automatyczne uruchomienie (user-agent `vercel-cron`) gdy `VERCEL_ENV` ≠ `production`, więc staging nie wyśle maili ani SMS nawet po włączeniu; `GUEST_EMAIL_ENABLED` na Preview pozostaje dodatkowym zabezpieczeniem. Ręczne sprawdzenie na stagingu działa: `curl -H "Authorization: Bearer <CRON_SECRET>" <adres>/api/cron/przypomnienia`. Status ostatniego uruchomienia: `/admin/diagnostyka` (wymaga `app_events`).
- Treść maila zawiera standardowe godziny pobytu i informację o uzgodnieniu zameldowania (D108). Dojazd, odbiór kluczy i kontakt w szablonie nadal wymagają uzupełnienia.

### Schedule wygasania niepotwierdzonych rezerwacji (D063)
- **Co robi:** co 2 godziny (`0 */2 * * *`; `vercel.json` → `schedules.wygasanie-rezerwacji`, `GET`, `/api/cron/wygasanie-rezerwacji`, jitter do 15 min na Hobby; status zmieni się najpóźniej ok. 2 h + jitter po upływie holdu 48 h) wywołuje przez `service_role` funkcję `expire_stale_reservations()` (`pending_payment` po `hold_expires_at` → `expired`). Bez nowej migracji i bez rozszerzania uprawnień. Zapisuje zdarzenie `cron_expire` (widoczne w `/admin/diagnostyka`). **Nie wysyła maili ani SMS.**
- **Migracja:** `20261230100000_admin_expire_stale_reservations.sql` (funkcja `admin_expire_stale_reservations()` dla odczytu w panelu admina; schedule używa `expire_stale_reservations()` z migracji początkowej).
- **Zabezpieczenia:** ten sam `CRON_SECRET` (Bearer) i pominięcie automatycznego wywołania poza `VERCEL_ENV=production` (jak §6g). Leniwe wygasanie (panel admina, RPC rezerwacji/dostępności) zostaje jako zabezpieczenie; UI i tak pokazuje „Wygasła” wg statusu efektywnego.
- **Ręcznie na stagingu:** `curl -H "Authorization: Bearer <CRON_SECRET>" <adres>/api/cron/wygasanie-rezerwacji` (zwraca `{expired: N}`).

### Schedules powiadomień dla administratora (H4, H5)
- **Wspólne:** `CRON_SECRET` (Bearer), pominięcie automatycznego wywołania poza `VERCEL_ENV=production`, wysyłka przez Resend na `BOOKING_NOTIFY_EMAIL` z `BOOKING_FROM_EMAIL` (bez nich wynik „Brak zmiennych”, zdarzenie `email_error`). Wyniki w `app_events` i `/admin/diagnostyka`. Brak migracji.
- **`oczekujace-rezerwacje`** (`0 22 * * *` UTC = 02:00 w Batumi, `/api/cron/oczekujace-rezerwacje`): jeśli są rezerwacje `pending_payment` z nieupłyniętym holdem, mail z listą (numer, daty, blokada do, link do `/admin/rezerwacje/ID`); gdy brak – nic nie wysyła (zdarzenie `cron_pending_digest` z `pending: 0`). Idempotency-Key = data.
- **`statystyki-miesieczne`** (`0 18 28-31 * *` UTC = 22:00 w Batumi, `/api/cron/statystyki-miesieczne`): Vercel nie ma „ostatniego dnia”, więc schedule budzi się 28–31., a kod wysyła tylko gdy w Batumi jest ostatni dzień miesiąca; raz na miesiąc (znacznik `cron_monthly_stats` + Idempotency-Key). Treść i definicja obłożenia: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md) (H5). Ręcznie (nie z crona): `curl -H "Authorization: Bearer <CRON_SECRET>" "<adres>/api/cron/statystyki-miesieczne?force=1"` wysyła statystyki bieżącego miesiąca bez sprawdzania dnia.
- Godziny to UTC; Hobby ma jitter do 15 min. Statystyki liczone są o 22:00, więc zgłoszenia z ostatnich 2 godzin miesiąca nie wejdą do maila.

## 6j. Minimalny pobyt i sezon rezerwacji (migracja `20261208130000_booking_rules_season.sql`)
Konfiguracja w `/admin/apartament`: **minimalna liczba nocy** (istniejące `properties.minimum_stay_nights`; domyślna dla nowych wierszy 2 – propozycja D012, Open) i **sezon** (`season_start`/`season_end`, tekst `MM-DD`, powtarza się co roku; puste = brak ograniczenia). Migracja nie wpisuje żadnych wartości sezonu – ustawiasz je w panelu po potwierdzeniu z Robertem (25.10–5.05 z rozmowy to wciąż `[DO POTWIERDZENIA]`).
- Stosuje się automatycznie (D072). Idempotentna. Dodaje kolumny + CHECK, funkcję `stay_in_season` i nową wersję `create_pending_reservation` (13 arg., ta sama sygnatura; wrapper z `p_guest_locale` działa bez zmian).
- Przed migracją kod działa: sezon jest ignorowany, minimum czytane z istniejącej kolumny; zapis sezonu w panelu zwraca komunikat z odsyłaczem tutaj.
- Istniejący wiersz zachowuje dotychczasowe `minimum_stay_nights` (zmieniono tylko wartość domyślną dla nowych); ustaw je w panelu.
- Semantyka sezonu: pobyt mieści się w całości w jednym oknie sezonu – przyjazd ≥ początek, wyjazd ≤ koniec (włącznie). Ostatnia dozwolona noc to noc przed dniem końca; wyjazd w dniu końca sezonu jest dozwolony. Początek późniejszy niż koniec (np. 10-25 → 05-05) = sezon przez przełom roku.
- Podwójna walidacja: (1) formularz/kalendarz (pomocniczo: wyszarzone daty, podpowiedź), (2) akcja serwera (`bookingSchema`), (3) RPC w bazie (`min_stay`, `season`). Sezon **nie zastępuje** blokad terminów (`calendar_blocks`) – działają niezależnie.

## 6i. Przygotowanie bazy pod płatności (bez bramki)

- **Migracja (automatyczna, D072):** `supabase/migrations/20261208120000_reservation_payments.sql`. Idempotentna. Dodaje do `reservations` niezależne od statusu rezerwacji pola `deposit_status`/`balance_status` (`not_required`/`pending`/`paid`/`refunded`/`failed`, domyślnie `not_required`), kwoty (`*_amount_minor`, NULL), terminy (`*_due_at`, NULL), daty wpłat, `payment_method`, `payment_note`; tabelę `reservation_payments` (księga wpłat i zwrotów, tylko odczyt dla admina) oraz funkcję `record_reservation_payment` (jedyna ścieżka zapisu z panelu).
- **Kolejność:** kod działa przed migracją (panel pokazuje „moduł płatności nieaktywny”, lista bez plakietki); po migracji w `/admin/rezerwacje/<id>` pojawiają się akcje zaliczki/całości. Formularz gościa, RPC `create_pending_reservation` i e-maile bez zmian.
- **Nie ma reguł biznesowych:** żadna kwota, procent ani termin zaliczki nie jest wpisany (D012–D014 Open); wartości ustawia się per rezerwacja. Walutę i sumę niosą istniejące `currency` (domyślnie USD, D140) i `total_amount_minor`. **Migracja waluty (D140):** `supabase/migrations/20261230120000_currency_usd.sql` zmienia tylko wartość domyślną `currency` na `USD` (i `properties.currency` PLN→USD); stare rezerwacje testowe w PLN zostają bez przeliczenia. Stosuje ją integracja Supabase na stagingu; na produkcji w kolejności po poprzednich.
- **Dane wrażliwe:** nie wpisuj numerów kont/IBAN ani danych karty w `payment_note`/księdze (pole ma limit 500 znaków, to tylko krótka notatka).

## 6h. Naprawa historii migracji (Supabase)

Migracje były początkowo (historycznie) wklejane ręcznie w SQL Editor, więc `supabase_migrations.schema_migrations` na stagingu może być niepełna, a check GitHuba „Supabase Preview” może zgłaszać błąd. Przyczyny nie zgadujemy – potrzebny jest log (GitHub → PR/commit → check „Supabase Preview” → Details; Supabase → Database → Migrations) [DO POTWIERDZENIA: treść błędu od Konrada].

1. Sprawdź: `select version, name from supabase_migrations.schema_migrations order by version;`
2. Sprawdź wersje plików w `supabase/migrations/`, w tym `20261205110000` (reservation_confirmation).
3. Dla migracji **faktycznie zastosowanych** (a tylko dla nich) dopisz brakujące wiersze:
   `insert into supabase_migrations.schema_migrations (version, name) values ('20261124120000','initial_schema') on conflict do nothing;` (analogicznie pozostałe; kolumny tabeli sprawdź w swojej wersji Supabase [DO POTWIERDZENIA]).
4. Pliki migracji są powtarzalne (`if not exists`, `drop ... if exists` + `create`, `create or replace`, `on conflict do nothing`), więc ponowne uruchomienie przez integrację nie powinno kończyć się błędem „already exists”.
5. Repo nie zawiera `supabase/config.toml`; jeśli integracja wymaga katalogu `supabase` w root repo – układ jest zgodny (`supabase/migrations`), a `project_id`/powiązanie gałęzi z projektem ustawia się w panelu integracji [DO POTWIERDZENIA].

## 7. Otwarte punkty

D064 (pauzowanie Supabase), D066 (domena). Szczegóły: `docs/DECISIONS.md`.
