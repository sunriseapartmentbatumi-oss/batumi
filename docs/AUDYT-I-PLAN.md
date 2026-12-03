# Audyt dokumentacji i plan implementacji (2026-12-03)

Stan: `staging` po PR #1–#49. Audyt przeglądowy (lektura dokumentów i grep kodu); nie uruchamiano aplikacji ani CI. Bez nowych decyzji D; dane wrażliwe (bank, SMS, paszport, numer kierowcy) poza repo.

## 1. Rozbieżności (dokument → kod)

| # | Plik | Dokument mówi | Stan faktyczny | Status |
|---|---|---|---|---|
| 1 | `README.md` | „repozytorium nie ma auto-merge” | PR do `staging` ma auto-merge po zielonym CI (`ci.yml`, job `automerge`) | poprawione |
| 2 | `README.md` | env: tylko 6 zmiennych; „cron nieużywany – D063” | są też `GUEST_EMAIL_ENABLED`, `CRON_SECRET`, `REMINDER_DAYS_BEFORE`; cron przypomnień (D083) | poprawione |
| 3 | `CLAUDE.md` | „Agent nie merguje PR-ów”; stan z 2026-11-24 | auto-merge do `staging` robi GitHub; stan nieaktualny | poprawione (wskazanie na ten plik) |
| 4 | `CONTINUE-2026-12-03.md` | pole tekstu hero 24% z przewijaniem | auto-height, bez scrolla (#48) | poprawione |
| 5 | `DECISIONS.md` D075 | „brak auto-merge, merge ręczny” | auto-merge do `staging` | **poprawione** – D075 zaktualizowane (decyzja Konrada): auto-merge tylko do `staging`, `main` za zgodą Roberta |
| 6 | `DECISIONS.md` D014/D019/D020/D021 | Open (min. pobyt, max gości, check-in/out) | D108 ustala limit gości i godziny 14:00/11:00; D019/D020 wciąż „Open” | do uzgodnienia (adnotacja „Superseded by D108” = decyzja) |
| 7 | `src/lib/site.ts`, strony PL/EN | 42 m² | Robert podał 40,41 m² + balkon ~6 m² (status 2.12); rejestr faktów/SEO do sprawdzenia | **kod do poprawy** (osobny PR, wymaga potwierdzenia: 40,41 vs 41) |
| 8 | `ROBERT-KONRAD-STATUS-2026-12-02.md` | m.in. pole 24%, PR #44 otwarty, `main`=3121934 | hero auto-height; stan PR/main zmienny | dokument migawkowy – nie edytowany |
| 9 | `ROBERT-KONRAD-STATUS` §4 | min. 2 noce, USD, zwroty 14 dni | kod: min. pobyt 1 (neutralny default), brak cen | zgodnie: niezaimplementowane (Open) |
| 10 | `SETUP.md`, `ARCHITECTURE.md` | domena `test-sunrise-batumi.vercel.app` | status wskazuje także `test.sunriseapartmentbatumi.pl` | **rozstrzygnięte** (Konrad): `.pl` docelowa, `test.` = staging, vercel.app pomocnicza; docs i kod (`site-url.ts`) zaktualizowane |
| 11 | `DECISIONS.md` | numeracja D084–D107 zarezerwowana, D108 użyte | lokalne D077–D100 niezintegrowane | do uzgodnienia (plan numeracji) |
| 12 | `README.md` stan | „blokada terminu bez płatności” | + kalendarz zakresu, limit gości, ukrycie „Zajęte terminy” na Production (VERCEL_ENV) | ogólnie zgodne |

Zgodne z kodem (sprawdzone): jeden projekt Vercel, `main`=prod/`staging`=preview, `vercel.json` cron 06:00, migracje (5 plików, stosowane ręcznie), brak zdjęć Commons (HANDOVER), ilustracje AI, `get_unavailable_ranges` bez zmian SQL.

## 2. Plan kolejnych kroków

Legenda: ✅ zrobione · 🟡 częściowe · ⬜ niezrobione · ⛔ zablokowane (czeka na decyzję/odpowiedź).

### P0 – przed publikacją produkcyjną
1. ⬜ Korekta metrażu (7) – zależy od potwierdzenia Roberta (40,41 vs 41).
2. ⬜ Migracje na produkcji (5 plików, kolejno; D072) – Konrad, ręcznie.
3. ⬜ Zmienne środowiskowe Production (w tym `CRON_SECRET`; `GUEST_EMAIL_ENABLED` dopiero z własną domeną nadawcy) – Konrad.
4. ⬜ Ochrona gałęzi (D076) i potwierdzenie ustawień – Konrad.
5. ⛔ Promocja `staging` → `main` – tylko po jawnej zgodzie Roberta/Konrada (D033/D034).
6. 🟡 Domena `.pl` wybrana (rozstrzygnięte); DNS/zakup/przypięcie do Production – Konrad po zgodzie (D050/D066). ⛔ Domena `.com`: **czeka na Roberta** – pytanie 33 w `docs/stage-0/pytania_do_wlasciciela.md` (kupować? przekierowanie; jedna domena kanoniczna).

### P1 – reguły biznesowe Roberta (wszystkie ⛔ do czasu decyzji; nie aktywować Open)
7. Sezon i ceny (USD), min. 2 noce (D014) → potrzebne: tabela sezonów, waluta (D046/D048).
8. Hold 24 h (dziś `p_hold_minutes` konfigurowalne) – po decyzji wpisać wartość.
9. Zaliczka 30% / pełna płatność (D012), anulacje i zwroty 14 dni (D013), brak kaucji – zależne od regulaminu i prawnika (D047/D049).
10. Nowe pola formularza (np. godzina przyjazdu) – wymagają migracji (nowy plik) i decyzji.
11. Płatności (D011/D048, TBC/Przelewy24) – Faza C, zależne od 7–9; webhook jako źródło prawdy, idempotencja.
12. Przypomnienia: 🟡 kod i cron są; włączenie maili dla gości zależy od domeny nadawcy (D077/D078).

### P2 – jakość
13. 🟡 Testy: 78 jednostkowych/integracyjnych (logika zakresu, walidacja, akcje); ⬜ brak e2e (Playwright) kalendarza i formularza, ⬜ brak testów admina.
14. ⬜ SEO/Lighthouse: pomiar wyników, strukturalne dane (po korekcie metrażu), indeksacja dopiero po publikacji (obecnie noindex).
15. 🟡 A11y: kontrasty sprawdzane skryptami per PR; ⬜ audyt całościowy (axe, czytnik ekranu, kalendarz klawiaturą).
16. ⬜ Analityka + zgoda cookies; ⬜ polityki prawne (regulamin, prywatność) – zależne od D049.

### P3 – treści (czekają na Roberta)
17. ⬜ Przewodnik: port/rejs, delfinarium, starówka, Zeda Chkhutuneti, Turcja – po materiałach i weryfikacji nazw/cen/godzin; bez niezweryfikowanych twierdzeń.
18. ⬜ Spacer 360°/film – hosting do ustalenia (Konrad).
19. ⬜ Odpowiedzi na `stage-0/pytania_do_wlasciciela.md` (część A) i uzupełnienie `rejestr_faktow.csv`/`site.ts`; Smart TV 46" do potwierdzenia.
20. ✅ Zrobione: strona PL/EN, rezerwacja z kalendarzem i limitem gości, panel admina (nowy wygląd), diagnostyka, hero z ilustracjami AI, galeria/spacer, widżety, auto-merge do staging.

## 3. Zależności (skrót)
Metraż → SEO/dane strukturalne. Decyzje 7–9 → regulamin → płatności (11). Domena (6) → maile do gości (12) → produkcja z pełnym przepływem. Migracje produkcyjne (2) i env (3) → promocja (5).
