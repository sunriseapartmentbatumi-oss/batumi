# Stan projektu, audyt dokumentacji i plan implementacji

## Stan na 5 grudnia 2026 r.

- **Środowisko testowe.** Ostatnia wersja funkcjonalna to `a2b6b8f`. Vercel wdrożył ją pomyślnie, a kontrole PR #74 przeszły. Na stronie głównej są glob otwierający spacer fotograficzny, animowana pogoda, zegar z fazą Księżyca, dźwięki Bulwaru Batumi i ilustracja „I ❤️ BATUMI”. Na telefonie zdjęcie jest nad opisem, a menu ma ikonę otwierania i zamyka się po kliknięciu poza nim. Galeria zachowuje proporcje zdjęć. [Strona testowa](https://test.sunriseapartmentbatumi.pl/) · [PR #44](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/44) · [PR #63](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/63) · [PR #71](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/71) · [PR #72](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/72) · [Kontrole PR #74](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/74/checks)
- **Formularz rezerwacji.** Wysłanie zapytania uruchamia testową blokadę terminu na 24 godziny. Formularz ma wybór dat i gości oraz okna z projektami regulaminu i polityki prywatności. Płatności są na etapie wyboru modelu. [Formularz testowy](https://test.sunriseapartmentbatumi.pl/rezerwacja) · [PR #60](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/60) · [PR #62](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/62)
- **Panel administracyjny.** Ma własną nawigację, czytelniejszą diagnostykę, kalendarz z paskami pobytów i listę rezerwacji z domyślnym widokiem aktywnych pobytów oraz paginacją. Konto testowe jest potrzebne do odbioru widoków po zalogowaniu i przejścia całej ścieżki rezerwacji. [Panel testowy](https://test.sunriseapartmentbatumi.pl/admin) · [PR #68](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/68) · [PR #73](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/73) · [PR #74](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/74)
- **Produkcja.** Domena `sunriseapartmentbatumi.pl` działa i pokazuje wcześniejszą wersję serwisu. Ostatnie scalenie na `main` (`53f1ad9`) dotyczyło dokumentacji. Wdrożenie zmian ze `staging` wymaga osobnej decyzji po odbiorze. [Strona produkcyjna](https://sunriseapartmentbatumi.pl/) · [PR #58](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/58)

W Chromium sprawdzono mobilną stronę główną, spacer, odtwarzanie dźwięku, oba okna z projektami dokumentów, link WhatsApp i ekran logowania. Pełna próba rezerwacji i kontrola panelu po zalogowaniu pozostają do wykonania.

Limit gości i standardowe godziny pobytu są już zatwierdzone. Apartament przyjmuje do trzech dorosłych bez dzieci lub do dwóch dorosłych z maksymalnie dwojgiem dzieci. Standardowe zameldowanie zaczyna się o 14:00, a wymeldowanie jest do 11:00 czasu Batumi. Robert uzgadnia godzinę zameldowania z gośćmi i potwierdza ją w recepcji. Projekty regulaminu powinny uwzględnić te ustalenia. [D108](DECISIONS.md)

### Decyzje do akceptacji Roberta

| Nr | Sprawa | Decyzja potrzebna od Roberta |
|---|---|---|
| 1 | Metraż oferty | Potwierdź metraż wewnętrzny i balkon oraz podaj źródło wartości. W kodzie jest 42 m², a w rozmowie z 2 grudnia podałeś 40,41 m² i balkon około 6 m². Wystarczy podać rodzaj źródła, np. plan lokalu. [Pytanie 32](stage-0/pytania_do_wlasciciela.md#do-decyzji-roberta) |
| 2 | Blokada terminu | Czy 24 godziny mają obowiązywać również po uruchomieniu wersji produkcyjnej? Wskaż, kto odpowiada na zapytania w tym czasie. [Pytanie 41](stage-0/pytania_do_wlasciciela.md#do-decyzji-roberta) |
| 3 | Regulamin i prywatność | Zgłoś poprawki do projektów i potwierdź skierowanie ich do weryfikacji prawnej. Ustal, kto występuje jako wynajmujący i administrator danych oraz jakie zasady pobytu dotyczą zwierząt. Dane do projektu należy przekazać prywatnie. [Projekty w formularzu](https://test.sunriseapartmentbatumi.pl/rezerwacja) |
| 4 | Ceny i zasady rozliczeń | Potwierdź lub skoryguj propozycję minimum 2 nocy, cen w USD i pobytu bez kaucji. Do ustalenia są ceny sezonowe, zaliczka, zasady dla rezerwacji last minute, anulowania i zwrotów. [Pytania 37–42](stage-0/pytania_do_wlasciciela.md#do-decyzji-roberta) |
| 5 | Sposób płatności | Wybierz, czy opracowujemy ręczny przelew na start, badamy gruzińską bramkę, czy pozostajemy przy zapytaniach bez płatności przez stronę. Analiza opisuje także wariant z podmiotem w UE. [Warianty płatności](PAYMENTS-RESEARCH.md#3-warianty) |
| 6 | WhatsApp | Wybierz, czy kontakt ma pozostać publiczny, przejść na osobne konto do wynajmu, czy być przekazywany dopiero po potwierdzeniu rezerwacji. [Kontakt na stronie testowej](https://test.sunriseapartmentbatumi.pl/kontakt) |
| 7 | Domena .com | Potwierdź, czy zostajemy przy `.pl`, czy rozważamy również `.com` z przekierowaniem. [Pytanie 33](stage-0/pytania_do_wlasciciela.md#do-decyzji-roberta) |
| 8 | Przewodnik | Wybierz, które polecenia opracować najpierw, np. rejs, delfinarium, wyjazd w góry lub Turcję. Wskaż, do których możesz przekazać zdjęcia lub filmy. [Przewodnik](https://test.sunriseapartmentbatumi.pl/przewodnik) |

Punkty 1–3 wymagają decyzji przed odbiorem wersji produkcyjnej. **Po stronie Konrada** pozostają sprawdzenie migracji i konfiguracji środowiska produkcyjnego, pełna próba rezerwacji z zalogowanym panelem oraz hosting filmu do spaceru.

## 1. Rozbieżności (dokument → kod)

Punkt wyjścia audytu z 3 grudnia: `staging` po PR #1–#49. Audyt obejmował lekturę dokumentacji i kodu. Poniższe wpisy zachowują kontekst tego sprawdzenia.

| # | Plik | Dokument mówi | Stan faktyczny | Status |
|---|---|---|---|---|
| 1 | `README.md` | „repozytorium nie ma auto-merge” | PR do `staging` ma auto-merge po zielonym CI (`ci.yml`, job `automerge`) | poprawione |
| 2 | `README.md` | env: tylko 6 zmiennych; „cron nieużywany – D063” | są też `GUEST_EMAIL_ENABLED`, `CRON_SECRET`, `REMINDER_DAYS_BEFORE`; cron przypomnień (D083) | poprawione |
| 3 | `CLAUDE.md` | „Agent nie merguje PR-ów”; stan z 2026-11-24 | auto-merge do `staging` robi GitHub; stan nieaktualny | poprawione (wskazanie na ten plik) |
| 4 | `archive/CONTINUE-2026-12-03.md` | pole tekstu hero 24% z przewijaniem | auto-height, bez scrolla (#48) | poprawione |
| 5 | `DECISIONS.md` D075 | „brak auto-merge, merge ręczny” | auto-merge do `staging` | **poprawione** – D075 zaktualizowane (decyzja Konrada): auto-merge tylko do `staging`, `main` za zgodą Roberta |
| 6 | `DECISIONS.md` D014/D019/D020/D021 | Open (min. pobyt, max gości, check-in/out) | D108 ustala limit gości i godziny 14:00/11:00; D019/D020 wciąż „Open” | do uzgodnienia (adnotacja „Superseded by D108” = decyzja) |
| 7 | `src/lib/site.ts`, strony PL/EN | 42 m² | Robert podał 40,41 m² + balkon ~6 m² (status 2.12); rejestr faktów/SEO do sprawdzenia | **kod do poprawy** (osobny PR, wymaga potwierdzenia: 40,41 vs 41) |
| 8 | `archive/ROBERT-KONRAD-STATUS-2026-12-02.md` | m.in. pole 24%, PR #44 otwarty, `main`=3121934 | hero auto-height; stan PR/main zmienny | zarchiwizowany w `docs/archive/` (migawka) |
| 9 | `archive/ROBERT-KONRAD-STATUS` §4 | min. 2 noce, USD, zwroty 14 dni | kod: min. pobyt 1 (neutralny default), brak cen | zgodnie: niezaimplementowane (Open) |
| 10 | `SETUP.md`, `ARCHITECTURE.md` | domena `test-sunrise-batumi.vercel.app` | status wskazuje także `test.sunriseapartmentbatumi.pl` | **rozstrzygnięte** (Konrad): `.pl` docelowa, `test.` = staging, vercel.app pomocnicza; docs i kod (`site-url.ts`) zaktualizowane |
| 11 | `DECISIONS.md` | dawny plan numeracji D084–D107 | lokalne D077–D100 Roberta nie zostały wgrane | **rozstrzygnięte** (Konrad, 2026-12-03): rezerwacja zniesiona, nowe D = kolejne wolne ID po D108 |
| 12 | `README.md` stan | „blokada terminu bez płatności” | + kalendarz zakresu, limit gości, ukrycie „Zajęte terminy” na Production (VERCEL_ENV) | ogólnie zgodne |

Zgodne z kodem (sprawdzone): jeden projekt Vercel, `main`=prod/`staging`=preview, `vercel.json` cron 06:00, migracje (5 plików, stosowane ręcznie), brak zdjęć Commons (HANDOVER), ilustracje AI, `get_unavailable_ranges` bez zmian SQL.

## 2. Plan kolejnych kroków

Legenda: ✅ zrobione · 🟡 częściowe · ⬜ niezrobione · ⛔ zablokowane (czeka na decyzję/odpowiedź).

### P0 – przed publikacją produkcyjną
1. ⛔ Korekta metrażu (7) – **czeka na Roberta**: pytanie 32 w `docs/stage-0/pytania_do_wlasciciela.md` (opcje 40 / 40,41 / 41 / 42 / inna, ze źródłem; lista miejsc do zmiany w tym pytaniu).
2. ⬜ Migracje na produkcji (5 plików, kolejno; D072) – Konrad, ręcznie.
3. ⬜ Zmienne środowiskowe Production (w tym `CRON_SECRET`; `GUEST_EMAIL_ENABLED` dopiero z własną domeną nadawcy) – Konrad.
4. ⬜ Ochrona gałęzi (D076) i potwierdzenie ustawień – Konrad.
5. ⛔ Promocja `staging` → `main` – tylko po jawnej zgodzie Roberta/Konrada (D033/D034).
6. 🟡 Domena `.pl` wybrana i dostępna. Konrad potwierdzi konfigurację DNS domeny dla maili do gości. ⛔ Domena `.com` czeka na decyzję Roberta (pytanie 33).

### P1 – reguły biznesowe Roberta (wszystkie ⛔ do czasu decyzji; nie aktywować Open)
7. Sezon i ceny (USD), min. 2 noce (D014) → potrzebne: tabela sezonów, waluta (D046/D048).
8. 🟡 Hold 24 h: wdrożony w kodzie (`HOLD_HOURS` w `rezerwacja/actions.ts`, bez migracji – `p_hold_minutes` bez limitu w SQL); decyzja Konrada 2026-12-03, wartość produkcyjna do potwierdzenia przez Roberta.
9. Zaliczka 30% / pełna płatność (D012), anulacje i zwroty 14 dni (D013), brak kaucji – zależne od regulaminu i prawnika (D047/D049).
10. Nowe pola formularza (np. godzina przyjazdu) – wymagają migracji (nowy plik) i decyzji.
11. Płatności (D011/D048, TBC/Przelewy24) – Faza C, zależne od 7–9; webhook jako źródło prawdy, idempotencja.
11a. ⛔ **Płatności – research i wybór wariantu** (`docs/PAYMENTS-RESEARCH.md`): przepływ request-to-book, dostawcy (Stripe nie obsługuje Gruzji; bramki gruzińskie Flitt/BoG iPay/Payze do weryfikacji), warianty A/B/C. Wariant A (przelew + umowa + ręczna wysyłka) to opcja do decyzji Roberta, nie domyślny MVP; wymagałby w adminie akcji „potwierdź przelew” i „wyślij umowę i regulamin”. **Czeka na decyzję Roberta** (pytania 34–44).
12. Przypomnienia: 🟡 kod i cron są; włączenie maili dla gości zależy od domeny nadawcy (D077/D078).

### P2 – jakość
13. 🟡 **102 testy jednostkowe i integracyjne** obejmują m.in. logikę rezerwacji, dokumenty prawne, listę rezerwacji i układ kalendarza administracyjnego. Do wykonania pozostaje pełna próba formularza, zapisu i obsługi rezerwacji w zalogowanym panelu.
14. ⬜ SEO/Lighthouse: pomiar wyników, strukturalne dane (po korekcie metrażu), indeksacja dopiero po publikacji (obecnie noindex).
15. 🟡 A11y: kontrasty sprawdzane skryptami per PR; ⬜ audyt całościowy (axe, czytnik ekranu, kalendarz klawiaturą).
16. ⬜ Analityka i zgoda cookies czekają na ustalenia prawne (D049).
16b. ⏳ **Regulamin i polityka prywatności – drafty w popupie formularza** (`src/content/legal.ts`, wersja zgód `draft-2026-12-04` zapisywana w `terms_version`/`privacy_version`): wdrożone jako PROJEKT, **czeka na Roberta** (pytanie 47: treść, dane administratora, pola `[DO POTWIERDZENIA]`) i weryfikację prawnika. Brak osobnych stron `/regulamin` i `/polityka-prywatnosci`.
16a. ⏳ **Admin: przegląd i redesign** – zaplanowane na później, czeka na zrzuty ekranu od Konrada. (1) Konrad dostarcza 2–3 zrzuty (dashboard, lista rezerwacji, szczegóły rezerwacji na telefonie) → ocena wyglądu. (2) Ewentualny pełniejszy redesign: nawigacja boczna/górna, ikony, widok kalendarza, formularze (apartament, udogodnienia, blokady) w stylu formularza rezerwacji. (3) Weryfikacja w przeglądarce i na mobile – po #41 sprawdzono tylko kontrast skryptem, nie wizualnie. Bez zmian logiki/uwierzytelniania; bez migracji. ✅ Zrobione (2026-12-04): admin ma własny root layout `src/app/(admin)` – jedna granatowa belka (nawigacja, „Zobacz stronę ↗", Wyloguj) bez nagłówka i stopki gościa; baner STAGING zachowany; belka na stronie logowania bez menu. Kalendarz admina zrobiony (2026-12-04): ciągłe paski pobytów zawijane po tygodniach (koniec = dzień wyjazdu), statusy odróżnione kolorem, wzorem i ikoną (oczekująca / potwierdzona / blokada) z legendą, imię lub referencja, liczba osób i godzina wygaśnięcia holdu (Asia/Tbilisi), podświetlony dzisiejszy dzień, nawigacja jako przyciski, lista na mobile. Lista rezerwacji przebudowana pod duży wolumen (2026-12-04): domyślnie „Aktywne" (oczekujące + potwierdzone, pobyty niezakończone, od najbliższego przyjazdu), „Wszystkie"/pojedyncze statusy w filtrze, paginacja serwerowa 25/stronę z licznikiem „Wyniki: N · strona X z Y", kompaktowe wiersze (status: ikona + tekst + kolor; oczekujące wyróżnione z „do" godziną holdu), karty <900 px; CSV eksportuje cały wynik filtra (limit techniczny 5000 wierszy). Reszta punktu (zrzuty, redesign pozostałych widoków) nadal czeka.

### P3 – treści (czekają na Roberta)
17a. ⏳ **Przewodnik – rozbudowa:** czy dodawać kolejne rekomendacje (wycieczki z kierowcą, Turcja, inne) i kto dostarcza szczegóły/zdjęcia – **czeka na Roberta** (pytanie 45). Nagłówek nie podaje już liczby pozycji; strona zapowiada „wkrótce".
17b. ⏳ **Kontakt – numer WhatsApp:** publicznie czy dopiero po potwierdzeniu rezerwacji (prywatność/RODO vs konwersja) – **czeka na Roberta** (pytanie 46). Dziś numer jest na stronie Kontakt.
17. ⬜ Przewodnik: port/rejs, delfinarium, starówka, Zeda Chkhutuneti, Turcja – po materiałach i weryfikacji nazw/cen/godzin; bez niezweryfikowanych twierdzeń.
18. ⬜ Spacer 360°/film – hosting do ustalenia (Konrad).
19. ⬜ Odpowiedzi na `stage-0/pytania_do_wlasciciela.md` (część A) i uzupełnienie `rejestr_faktow.csv`/`site.ts`; Smart TV 46" do potwierdzenia.
20. ✅ Zrobione: strona PL/EN, rezerwacja z kalendarzem i limitem gości, panel admina (nowy wygląd), diagnostyka, hero z ilustracjami AI, galeria/spacer, widżety, auto-merge do staging.

## 3. Zależności (skrót)
Metraż → SEO/dane strukturalne. Decyzje 7–9 → regulamin → płatności (11). Domena (6) → maile do gości (12) → produkcja z pełnym przepływem. Migracje produkcyjne (2) i env (3) → promocja (5).

## 4. Punkt kontynuacji (przeniesiony z `archive/CONTINUE-2026-12-03.md`, stan 2026-12-03)

- Paleta łączy granat #182B3A, szampańskie ramki #D8C8AE, kość słoniową #FAF7F1 i złote akcenty. Serwis używa Manrope, sześciu ilustracji AI i dźwięków bulwaru z autostartem zależnym od przeglądarki.
- Panel tekstowy dostosowuje wysokość do treści. Na telefonie jest pod zdjęciem, a na komputerze u dołu kadru. Sterowanie jest pod kadrem.
- Opracowane zdjęcia wnętrza i cztery widoki z balkonu; basen poza ofertą. Morze/plaża ok. 200 m w linii prostej (metoda: `content/SEA-DISTANCE.md`; nie jako odległość piesza).
- Robert dostarczy zdjęcia/filmy: port i rejs, delfinarium, starówka, wycieczka z kierowcą do restauracji w Zeda Chkhutuneti, Turcja (herbata, Rize; opcjonalnie bazar Hopa). Nazwa lokalu, przystanki, godziny i ceny wymagają weryfikacji; nie publikować dawnych kosztów jako cennika; numeru kierowcy brak w repo.

## 5. Nieścisłości wymagające decyzji (bez zmian w D)

Metraż (pyt. 32, Robert); D014 i D021 pozostają Open (D019/D020 oznaczone jako zastąpione przez D108); domena `.com` (Robert).
