# Płatności za rezerwacje – research (stan na 2026-12-03)

Dokument roboczy; **nie jest decyzją** i nie aktywuje reguł `Open` (D011/D012/D013/D048). Nowe decyzje po akceptacji Roberta dostaną kolejne wolne ID po D108. Dane wrażliwe (konta, numery) poza repozytorium.

Oznaczenia: ✅ zweryfikowane 2026-12-03 w źródle pierwotnym · ⚠️ niepewne (blogi, zasłyszane, wymaga sprawdzenia u dostawcy/banku).

## 1. Zalecany przepływ: request-to-book

Brak płatności od razu po formularzu. Obecny formularz tworzy rezerwację wstępną (`pending`) z blokadą terminu – to zostaje.

```
pending (formularz, termin zablokowany)
  → akceptacja przez właściciela (w czasie blokady zapytania, D109)
  → hold na zaliczkę (PROPOZYCJA dla przyszłych płatności, niepotwierdzona; nie mylić z obecną blokadą zapytania)
  → zaliczka → confirmed
  → reszta należności przed przyjazdem (balance_paid)
  → expired (brak zaliczki w czasie hold) / cancelled (wg polityki anulacji)
```

Czas na zaliczkę, jej wysokość i termin dopłaty pozostają propozycjami dla przyszłej integracji płatności; wartości i terminy: [KOMUNIKACJA-Z-GOSCIEM](KOMUNIKACJA-Z-GOSCIEM.md) §1. Blokada zapytania dotyczy obecnego procesu bez płatności online (D109). Warunki rezerwacji last minute wymagają decyzji (pytanie 39).

## 2. Dostawcy płatności

| Dostawca | Stan | Status |
|---|---|---|
| Stripe | Gruzji nie ma na liście krajów obsługiwanych (`stripe.com/global`, sprawdzone 2026-12-03: brak Georgia). Możliwy tylko przez podmiot w kraju obsługiwanym (np. UE) | ✅ lista; ⚠️ szczegóły podmiotu UE |
| PayPal | W Gruzji raczej tylko wysyłanie płatności, brak odbierania; źródła niezgodne | ⚠️ |
| Revolut (Business/płatności online) | Niedostępny dla podmiotu z Gruzji | ⚠️ |
| Polskie bramki (Przelewy24, PayU, Tpay) | Wymagają podmiotu zarejestrowanego w PL (KYC, konto PLN; rozliczenia w USD wg D140 to dodatkowy punkt do sprawdzenia u dostawcy) | ⚠️ (do potwierdzenia u dostawcy) |
| Flitt (TBC) | Gruzińska bramka kartowa | ⚠️ dostępność, prowizje, wymagania, waluty |
| Bank of Georgia – iPay | Gruzińska bramka kartowa | ⚠️ jw. |
| Payze | Gruzińska bramka/agregator | ⚠️ jw. |

Wszystkie gruzińskie bramki wymagają zwykle podmiotu/konta w Gruzji i weryfikacji (KYC); warunki, prowizje i obsługa kart zagranicznych do potwierdzenia bezpośrednio u dostawców i banku (pytanie 43). Nic nie zakładano ani nie zamawiano (D034).

## 3. Warianty

### Wariant A – przelew IBAN/SWIFT, ręczne potwierdzenie (**OPCJA DO DECYZJI ROBERTA, nie domyślny MVP**)
Gość dostaje dane do przelewu, właściciel ręcznie potwierdza wpłatę. Wymaga: skonstruowania **umowy i regulaminu pobytu** oraz **ręcznej wysyłki** (decyzja Konrada/Robert: to koszt tego wariantu). W panelu admina potrzebne byłyby:
- akcja „potwierdź wpłatę/przelew”;
- akcja „wyślij umowę i regulamin pobytu” (szablony, status wysłano + data);
- statusy `hold` / `deposit_paid` / `confirmed` / `balance_paid` / `expired`;
- pola `hold_expires_at`, `deposit_due_at`, `balance_due_at`, `deposit_amount`, `currency`;
- nowe maile Resend (zapytanie przyjęte, akceptacja + dane do przelewu, potwierdzenie wpłaty, przypomnienia o reszcie) – wymagają własnej domeny nadawcy (D077/D078);
- harmonogramy (dziś dwa Vercel Schedules: przypomnienia D083 i wygasanie holdów co 2 h, D063);
- migracja (nowy plik, stosowany automatycznie; D072) – dopiero po decyzji.
Zalety: brak prowizji bramki, brak integracji. Wady: praca ręczna, ryzyko opóźnień, błędy przy dopasowaniu wpłat, konieczność umowy.

### Wariant B – link płatności z bramki gruzińskiej + webhook
Po akceptacji system generuje link do płatności zaliczki; webhook bramki jest źródłem prawdy (idempotencja, weryfikacja podpisu), tabela `payments`. Wymaga konta firmowego w Gruzji i wybranej bramki (Flitt/BoG iPay/Payze), obsługi walut i kart zagranicznych.

### Wariant C – Stripe przez podmiot UE
Pełna automatyzacja i dobra dokumentacja, ale wymaga podmiotu w kraju obsługiwanym przez Stripe i rozliczeń podatkowych tego podmiotu; implikacje prawne/podatkowe do sprawdzenia z doradcą.

## 4. Rekomendacja robocza
Do czasu odpowiedzi Roberta nie implementować płatności. Kolejność: odpowiedzi na pytania 34–44 → decyzja o wariancie → regulamin/umowa (D047/D049) → projekt statusów i migracji → implementacja. Wariant A najtańszy technicznie, ale najdroższy operacyjnie; B/C wymagają podmiotu.

## 4a. Stan implementacji (2026-12-08)
Baza jest **przygotowana** (migracja `20261208120000_reservation_payments`, `docs/SETUP.md` §6i): osobne statusy zaliczki i całości, kwoty/terminy jako NULL oraz księga wpłat; panel admina pozwala ręcznie oznaczyć wpłatę lub zwrot. **Nie ma bramki, e-maili o płatności ani zmian w formularzu gościa.** Wybór metody płatności, kwoty i terminów nadal czeka na Roberta (pytania 34–44).

## 5. Powiązania
`docs/stage-0/pytania_do_wlasciciela.md` (pytania 34–44), `docs/AUDYT-I-PLAN.md` (P1, pozycja 11a), `docs/DECISIONS.md` (D011, D012, D013, D048).
