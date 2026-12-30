# Komunikacja z gościem i gospodarzem – katalog wiadomości (jedno źródło prawdy)

Stan: 2026-12-30. **Parametry (liczby dni/godzin, procenty, terminy) są podawane wyłącznie w tym dokumencie.** Pozostałe dokumenty (PRODUCT, PAYMENTS-RESEARCH, SETUP, DECISIONS, AUDYT, pytania do Roberta) tylko do niego odsyłają. Zmiana ustalenia Roberta = edycja tej tabeli (i, jeśli trzeba, zmiennej środowiskowej / kodu – patrz „Jak zmienić”).

Statusy wdrożenia: **W KODZIE** – działa na staging; **PROPOZYCJA** – brak szablonu/implementacji, nic nie jest wysyłane; **DO ZATWIERDZENIA PRZEZ ROBERTA** – wdrożone lub opisane roboczo, czeka na jego decyzję. Treści i kwot nie wymyślamy: brak szablonu = wiersz PROPOZYCJA.

## 1. Parametry

| Parametr | Wartość | Zmienna / miejsce | Uwagi |
|---|---|---|---|
| Blokada terminu po zapytaniu (hold) | **48 h** | stała `HOLD_HOURS` w `src/lib/booking/policy.ts` | D109. Wygasanie leniwe (D063, `expire_stale_reservations`) |
| Przypomnienie dla gościa przed przyjazdem | **21 dni** | `REMINDER_DAYS_BEFORE` (1–60) | robocza D141, pyt. 52 |
| Alert dla gospodarza przed przyjazdem | **14 dni** | `HOST_ALERT_DAYS_BEFORE` (1–60) | robocza D141, pyt. 52 |
| Zaliczka | **30%** ceny pobytu | tylko zasada w regulaminie (`src/content/legal.ts`) – brak w kodzie | PROPOZYCJA (D012 Open, pyt. 39, 51) |
| Termin wpłaty zaliczki | **3 dni** od potwierdzenia | jw. | PROPOZYCJA |
| Termin dopłaty reszty | **14 dni** przed przyjazdem | jw. | PROPOZYCJA |
| Zwrot przy anulowaniu | do **14 dni** przed przyjazdem | jw. | PROPOZYCJA (D013 Open, pyt. 38) |
| Wygasanie niepotwierdzonych (schedule `wygasanie-rezerwacji`) | co 2 godziny (`0 */2 * * *`) | `vercel.json` | zmienia status (najpóźniej ok. 2 h + jitter po upływie holdu) `pending_payment` → `expired` po holdzie (czas: wiersz hold); bez maila do gościa |
| Godzina cron (przypomnienia) | 06:00 UTC | `vercel.json` (`schedules.przypomnienia`) | automatycznie tylko Production (kod pomija Preview); Hobby: jitter do 15 min |
| Waluta kwot | USD | `src/lib/currency.ts` (D140) | |

**Obłożenie (H5):** noce potwierdzonych i zakończonych rezerwacji (`confirmed`, `completed`) przypadające w miesiącu ÷ liczba nocy w miesiącu. Noc zaczynająca się w dniu D należy do miesiąca dnia D; pobyt przez granicę miesięcy liczy się proporcjonalnie (np. 29.12–03.01 to 3 noce w grudniu i 2 w styczniu; wymeldowanie 1. dnia miesiąca nie daje nocy w tym miesiącu). Zapytania = rezerwacje utworzone w miesiącu (czas Batumi), ze statusem z chwili wysyłki. Duplikaty wyklucza znacznik w `app_events` (`cron_monthly_stats` + miesiąc) i `Idempotency-Key` Resend. Brak sumy wpłat (jeszcze bez płatności online).

Wiadomości wychodzą do gościa tylko przy `GUEST_EMAIL_ENABLED=true` i `BOOKING_FROM_EMAIL` z własnej zweryfikowanej domeny (D077/D078, SETUP §6e).

## 2. Katalog wiadomości

Kolumny: ID · zdarzenie/wyzwalacz · odbiorca · kanał · timing · język · status · plik w kodzie · treść.

### Do gościa

| ID | Wyzwalacz | Kanał | Timing | Język | Status | Plik | Treść/szablon |
|---|---|---|---|---|---|---|---|
| G1 | Zgłoszenie rezerwacji przyjęte – oczekuje (potwierdzenie przyjęcia) | e-mail | od razu po zapisie rezerwacji `pending_payment`, w tle obok H1; błąd wysyłki nie cofa rezerwacji (`email_error`) | PL/EN/RU wg języka formularza (inne → EN) | W KODZIE (wymaga `GUEST_EMAIL_ENABLED`; DO ZATWIERDZENIA PRZEZ ROBERTA – treść) | `src/lib/booking/guest-email.ts` (`buildGuestReceivedEmail`), `src/app/(pl)/rezerwacja/actions.ts` | numer zgłoszenia, termin, goście, informacja że to prośba oczekująca na potwierdzenie, blokada terminu (czas: §1), że po potwierdzeniu przyjdzie mail ze szczegółami, link do statusu, kontakt. Klucz idempotencji Resend `booking-received/<id>` (bez nowej kolumny) |
| G2 | Rezerwacja potwierdzona ręcznie przez właściciela | e-mail | w chwili potwierdzenia w `/admin` (jednokrotnie, `confirmation_email_sent_at`) | PL/EN wg `guest_locale` (RU → EN) | W KODZIE | `src/lib/booking/guest-email.ts`, `src/app/(admin)/admin/rezerwacje/actions.ts` | numer, daty, godziny zameldowania/wymeldowania, kontakt, link do statusu |
| G3 | Anulowanie / wygaśnięcie blokady | e-mail | – (wygaszanie co 2 h: wiersz w §1; mail tylko jako opcja, §4 pkt 6) | – | PROPOZYCJA | – | Brak szablonu; status widoczny na `/rezerwacja/status` |
| G4 | Zaliczka – prośba o wpłatę | e-mail | po potwierdzeniu, termin wg §1 | – | PROPOZYCJA | – | Brak szablonu i flow płatności (D011 Open) |
| G5 | Zaliczka – termin zbliża się / otrzymana | e-mail | wg §1 | – | PROPOZYCJA | – | Brak (panel Płatności rejestruje wpłaty ręcznie, bez maila) |
| G6 | Pozostała kwota – prośba / termin / otrzymana | e-mail | wg §1 | – | PROPOZYCJA | – | Brak |
| G7 | Przypomnienie X dni przed przyjazdem (dojazd, klucze, godziny, kontakt) | e-mail | `REMINDER_DAYS_BEFORE` dni przed przyjazdem, tylko `confirmed`; rezerwacja potwierdzona później niż próg – przy najbliższym przebiegu crona, nigdy przed potwierdzeniem; jednokrotnie (`reminder_sent_at`) | PL/EN/RU wg `guest_locale`, inne → EN | W KODZIE / DO ZATWIERDZENIA PRZEZ ROBERTA | `src/lib/booking/reminder.ts`, `src/app/api/cron/przypomnienia/route.ts` | numer, termin, osoby, godziny, dojazd/recepcja/paszport, link statusu, kontakt |
| G8 | Informacje przed przyjazdem (szczegóły dojazdu, kluczy) | e-mail | – | – | PROPOZYCJA | – | Dziś część treści zawarta w G7 |
| G9 | Po pobycie / podziękowanie, prośba o opinię | e-mail | – | – | PROPOZYCJA | – | Brak |

### Do gospodarza (właściciela)

| ID | Wyzwalacz | Kanał | Timing | Język | Status | Plik | Treść/szablon |
|---|---|---|---|---|---|---|---|
| H1 | Nowe zapytanie o termin | e-mail (`BOOKING_NOTIFY_EMAIL`) + SMS (`BOOKING_NOTIFY_SMS_TO`, Twilio) | od razu | PL | W KODZIE | `src/app/(pl)/rezerwacja/actions.ts`, `src/lib/booking/owner-sms.ts` | numer, daty, link do panelu; błędy kanałów logowane, nie blokują rezerwacji |
| H2 | Zbliżający się przyjazd potwierdzonego gościa | e-mail + SMS (jak H1) | `HOST_ALERT_DAYS_BEFORE` dni przed przyjazdem; jednokrotnie (`host_alert_sent_at`); niezależnie od `GUEST_EMAIL_ENABLED` | PL | W KODZIE / DO ZATWIERDZENIA PRZEZ ROBERTA | `src/lib/booking/reminder.ts` (`runHostAlerts`) | numer, imię, termin, liczba osób; bez danych kontaktowych gościa. Zakres („dokument”?) – pyt. 52c |
| H4 | Dzienny przegląd oczekujących rezerwacji | e-mail (`BOOKING_NOTIFY_EMAIL`) | schedule `oczekujace-rezerwacje`, 22:00 UTC (02:00 w Batumi); mail tylko gdy są `pending_payment` z trwającym holdem, inaczej nic | PL | W KODZIE / DO ZATWIERDZENIA PRZEZ ROBERTA | `src/app/api/cron/oczekujace-rezerwacje/route.ts`, `src/lib/booking/admin-reports.ts` | lista: numer, daty, blokada do, link do `/admin/rezerwacje/ID`; bez danych gości |
| H5 | Statystyki miesięczne | e-mail (`BOOKING_NOTIFY_EMAIL`) | schedule `statystyki-miesieczne`, `0 18 28-31 * *` UTC; kod wysyła raz, ostatniego dnia miesiąca wg Asia/Tbilisi | PL | W KODZIE / DO ZATWIERDZENIA PRZEZ ROBERTA | `src/app/api/cron/statystyki-miesieczne/route.ts`, `src/lib/booking/admin-reports.ts` | zapytania (zgłoszenia utworzone w miesiącu), potwierdzone, wygasłe, anulowane, oczekujące, wskaźnik obłożenia; bez danych gości. Definicja obłożenia: niżej |
| H3 | Powiadomienie o wpłacie / terminie wpłaty | e-mail/SMS | – | – | PROPOZYCJA | – | Brak |

## 3. Jak zmienić

| Co chcesz zmienić | Co edytować | Zmiana kodu? |
|---|---|---|
| Liczba dni przypomnienia dla gościa / alertu dla gospodarza | zmienna `REMINDER_DAYS_BEFORE` / `HOST_ALERT_DAYS_BEFORE` w Vercel (Preview i Production) + redeploy; zaktualizuj §1 | **Nie** |
| Czas blokady (48 h) | stała `HOLD_HOURS` w `src/lib/booking/policy.ts`; zaktualizuj §1 i tekst regulaminu/FAQ | **Tak** |
| Zaliczka, terminy, zwroty | zasady w regulaminie (`src/content/legal.ts`, `legal-ru.ts`), §1; automatyki płatności w kodzie nie ma | Tak (tekst); automatyka dopiero po decyzji D011–D014 |
| Treść maila G2 / G7 / H2 | `guest-email.ts`, `reminder.ts` (teksty PL/EN/RU w `COPY`) | **Tak** |
| Nowa wiadomość (np. G1, G3, G9) | dodaj wiersz w §2 jako PROPOZYCJA; wdrożenie = nowy szablon + wyzwalacz + wzmianka w SETUP | Tak |
| Wyłączenie wiadomości do gości | `GUEST_EMAIL_ENABLED` ≠ `true` | Nie |
| Zmiana godziny crona | `vercel.json` | Tak |

Po każdej zmianie: zmień wartość w §1, zmień status w §2, a w innych dokumentach nie wpisuj liczb – odsyłaj do tego pliku.

## 4. Do zatwierdzenia przez Roberta

1. Harmonogram przypomnień (§1: dni gość/gospodarz), treść maila G7 i język – pyt. 52, robocza D141.
2. Zakres alertu H2 (czy ma dotyczyć konkretnego dokumentu) – pyt. 52c.
3. Zaliczka, terminy i zwroty (§1) – pyt. 38, 39, 51 (D012–D014 Open) i konsultacja z prawnikiem.
4. Czy potrzebne maile G1, G3, G9 oraz maile o wpłatach G4–G6 (obecnie PROPOZYCJA, bez treści).
5. Czy maile G2 i G7 mają być w dodatkowych językach (dziś PL/EN, G7 także RU; reszta EN).
6. Czy gość ma dostać mail G3 o wygaśnięciu niepotwierdzonej rezerwacji (opcja; schedule wygasania zmienia dziś tylko status, nic nie wysyła). Do zatwierdzenia przed jakimkolwiek wdrożeniem.

## 5. Spójność z istniejącymi ustaleniami

- #76: alerty właściciela e-mail + SMS (H1), potwierdzenie gościa po ręcznym zatwierdzeniu (G2), blokada 48 h (D109).
- #79: panel Płatności rejestruje zaliczkę/całość ręcznie i nie wysyła maili; terminy/kwoty zaliczki nie są wpisane w kod.
- D083: schedule przypomnień automatycznie tylko Production; domyślne okno zmienione na wartość z §1 (D141 robocza).
