# Sunrise Apartment Batumi — wspólny stan Roberta i Konrada
Stan sprawdzony: **2 grudnia 2026**, po pracach nad pogodą i zegarem. Plan powrotu: **2 grudnia około 08:00 czasu polskiego**, nie 3 grudnia.

Ten dokument jest wspólnym punktem kontynuacji. Rozróżnia działający podgląd, zaakceptowane wymagania i pracę pozostającą do wykonania. Nie jest finalnym regulaminem ani potwierdzeniem integracji płatności.

## 1. Gdzie oglądać i gdzie pracować

| Miejsce | Stan |
|---|---|
| [Aktualny podgląd](https://batumi-git-style-sunrise-apartment-hero-batumi1.vercel.app/) | Najnowszy wygląd, galeria, zegar i pogoda |
| [PR #34](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/34) | Otwarty draft do staging; gałąź style/sunrise-apartment-hero |
| [PR #33](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/33) | Otwarty draft, osobny wariant spaceru fotograficznego; niescalony |
| [Stała domena testowa](https://test.sunriseapartmentbatumi.pl) | Najnowsze zmiany wymagają ręcznej integracji do staging; nie utożsamiać jej z podglądem gałęzi |
| staging | Podczas sprawdzenia: f36ddea85f6743ceea664c412e08ba1b1e3d4b34 |
| main / produkcja | Nie zmieniano przez te prace; agent nie wykonał merge'a ani force-pusha |

Kontrola wersji funkcjonalnej PR #34 przed dodaniem tego podsumowania: **2d6f9d81ffc82280d33b5a9698f9926f4c0b8ac4**. GitHub Actions „checks”: success; wdrożenie Vercel: wcześniej potwierdzone success. Pominięty Supabase Preview nie jest dowodem testów bazy. Ten dokument dodaje kolejny commit dokumentacyjny.

**Ważne:** samo otwarcie tej rozmowy na innym komputerze nie synchronizuje lokalnych plików. Kod i publiczna dokumentacja są dostępne przez GitHub. Lokalne materiały robocze i oryginały zdjęć należy osobno bezpiecznie przekazać/zarchiwizować.

## 2. Gotowe w aktualnym podglądzie

- Pełna nazwa marki: **Sunrise Apartment Batumi**. Skrót wyłącznie w haśle: „Odkryj Gruzję. Poczuj Batumi. Zamieszkaj w Sunrise Apartment.”
- Sześć zmieniających się co 6 sekund ilustracji Batumi: wizja wyspy, starówka, nocna dzielnica, hotel La Quinta, kuchnia gruzińska, panorama od morza. Grafiki oznaczone jako AI, nie fotografie dokumentalne.
- Paleta: granat **#182B3A**, szampańskie ramki **#D8C8AE**, kość słoniowa **#FAF7F1**, subtelne złoto. Nagłówki **Cormorant Garamond**, treść **Manrope**, polskie znaki.
- Rozmyte przewijane pole tekstowe zajmuje **dolne 24%** zdjęcia (pierwotne 30% pomniejszone o 20%). Górne 76% bez tekstu. Sterowanie, atrybucja i muzyka pod kadrem.
- Dobrowolny ambient generowany w przeglądarce; start po kliknięciu, bez automatycznego odtwarzania. Pauza slajdów. Zmiany stanów sprawdzono w przeglądarce; nie wykonywano oceny odsłuchowej ani testu z niepodłączonym filmem.
- **18 zdjęć w galerii:** 13 opracowanych zdjęć wnętrza, 4 widoki z balkonu, dodatkowa łazienka z umywalką, lustrem i suszarką. Podobne kadry rozdzielone. W sypialni zdjęcia 3 i 4 zamienione.
- Zakładka „Balkon i widok”: cztery zdjęcia; na prośbę Roberta góry uwydatnione i lekko powiększone. Informacja o poglądowej skali widoczna. Budowy i dźwigi zachowano.
- Łazienka: dodano fotografię suszarki i opis jej dostępności dla gości; odbicie fotografującego usunięto z opracowanej wersji.
- Zdjęcia z retuszem generatywnym mogą różnić się drobnymi detalami; oryginały wnętrza zachowano. Materiał basenu pozostaje poza ofertą — bez potwierdzenia aktualności i dostępu.
- Pod zdjęciami są dwa widżety: data i zegar Batumi **Asia/Tbilisi, UTC+4**, odświeżanie co sekundę; pogoda z temperaturą, wiatrem i godziną danych, odświeżanie co 15 minut.
- Symbole dnia/nocy i warunków pogodowych z krótkimi animacjami, respektującymi ograniczenie ruchu. Motyw dnia/nocy używa przybliżonej pozycji słońca dla Batumi.
- Pogoda: **MET Norway**, prognoza modelowa na bieżącą godzinę, nie pomiar z apartamentu. Zapytania serwerowe, cache, walidacja i komunikat błędu; bez lokalizacji gościa i bez kluczy w repo. W przeglądarce potwierdzono wczytanie danych, działanie zegara i motyw nocny.
- Opis odległości PL/EN: **„Morze i plaża około 200 m w linii prostej od budynku.”** Google Maps pokazał ręczny pomiar około 181 m do brzegu. Trasa do punktu Batumi sea side prowadzi okrężnie 1,1 km / 15 min; najkrótszego rzeczywistego dojścia nie potwierdzono.

Szczegóły: [HERO-AI-AND-MUSIC.md](HERO-AI-AND-MUSIC.md), [PHOTO-RETOUCH.md](PHOTO-RETOUCH.md), [SEA-DISTANCE.md](SEA-DISTANCE.md), [BATUMI-NOW.md](BATUMI-NOW.md).

## 3. Ważne rozbieżności — nie uznawać za zakończone

1. **Metraż:** późniejsze oświadczenie Roberta to **40,41 m² plus balkon około 6 m²**. W aktualnym kodzie i podglądzie nadal występuje **42 m²**. Trzeba poprawić wszystkie miejsca PL/EN, schemat, metadane i inne pochodne opisy. Oświadczenie nie jest ogólną interpretacją gruzińskich zasad pomiaru.
2. **Spacer:** obecny podgląd pokazuje zdjęcia pomieszczeń oraz sekcję „Spacer 3D w przygotowaniu”. Nie ma gotowej panoramy 360° ani kompletnego skanu 3D. Film Robert przekazał Konradowi; hosting i podłączenie niepotwierdzone.
3. **PR #33 i #34:** zawierają nakładające się komponenty galerii/spaceru. Konrad powinien porównać i połączyć je świadomie, zachowując aktualne 18 zdjęć, kolejność i wygląd. Nie scalać mechanicznie starego wariantu modelu 3D.
4. **Regulamin i płatności:** zaakceptowane zasady zapisane w osobnych dokumentach nie oznaczają wdrożenia w formularzu, bazie lub bramce.
5. **Statusy dokumentów:** starszy pakiet z 29 listopada zawiera nieaktualne fragmenty. Dla zasad pobytu stosować późniejsze zaakceptowane aktualizacje z 1 grudnia; dla wyglądu i mediów — ten dokument.
6. **Przypomnienie:** poprzednie karty przygotowano na 3 grudnia. Robert doprecyzował powrót na **2 grudnia o 08:00 czasu polskiego**. Nie potwierdzono aktywnego przypomnienia na poprawiony termin; nie traktować kart propozycji jako uruchomionej automatyzacji.
7. Referencja zdjęcia hotelu użyta w ilustracji AI wymaga rozstrzygnięcia praw do źródła przed publikacją produkcyjną. Retusz AI nie usuwa praw do fotografii źródłowej.

## 4. Zaakceptowane wymagania biznesowe — do integracji przez Konrada

Źródłem szczegółów są:
- [Status z 1 grudnia](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/status-projektu-2026-12-01/docs/PROJECT-STATUS-2026-12-01.md).
- [Aktualizacja zasad pobytu](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/zasady-pobytu-2026-12-01/docs/BOOKING-RULES-UPDATE-2026-12-01.md).
- [Plan integracji](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/plan-integracji-2026-12-01/docs/INTEGRATION-PLAN-2026-12-01.md).

Najważniejsze: minimum **2 noclegi**, obecnie bez kaucji; rozliczenie pobytu w **USD**; zameldowanie od **14:00 czasu Batumi**; zasady wymeldowania według uzgodnień. Zmodyfikowany harmonogram wpłat, anulowania, zwrotów i odpowiedzialności za szkody zapisano w powyższych dokumentach. **Termin zwrotów 14 dni zastępuje wcześniejsze 30 dni**; bez automatycznej utraty całości wpłat lub arbitralnych kar. Przegląd prawny i prawo właściwe pozostają otwarte.

Docelowo bramka płatnicza, automatyczna informacja o wpłacie i integracja z TBC; Przelewy24 pożądane, wykonalność dla USD do sprawdzenia. Automatyczne przywrócenie po spóźnionej wpłacie tylko gdy termin nadal wolny, atomowo i z obsługą powtórnych zdarzeń. Nie deklarować gotowej integracji. Nie uruchamiać funkcji Open ani przepływu dokumentów tożsamości bez rozwiązania zaparkowanych kwestii.

## 5. Treści i materiały do dalszej pracy z Robertem

- Przewodnik: starówka i zabytki, port i rejs, delfinarium, wyjazd do Turcji: Rize, pola herbaciane, stara turecka wieś, pijalnia herbaty na wzgórzach, bazar Hopa.
- Robert doprecyzował główny cel górskiej wycieczki: **restauracja w Zeda Chkhutuneti**. Konkretna nazwa lokalu, wodospad, monastyr, trasa, godziny pokazów i aktualne koszty pozostają do weryfikacji.
- Orientacyjna propozycja przejazdu z prywatnym kierowcą: **150 GEL za samochód, maks. 4 osoby**; potwierdzić przed wyjazdem. Nie przedstawiać dawnych kosztów posiłku ani napiwku jako aktualnego cennika.
- Robert ma dostarczyć zdjęcia i filmiki z wymienionych atrakcji. Nie są jeszcze dołączone do kompletnej sekcji przewodnika.
- SABABA przy wejściu: deklarowana przez właściciela zniżka 20% po pokazaniu karty apartamentu — sprawdzić aktualność przed ostatecznym opisem.
- Nie publikować jako faktu twierdzeń o 95% przylotów do Kutaisi, zawsze najtańszym eSky, gwarantowanych 14 godzinach w Stambule czy lotnisku Batumi poniżej 1 km bez osobnej weryfikacji.

## 6. Dokumenty i numeracja

Pełne lokalne D077–D100 i zmieniony rejestr faktów zostały wcześniej odnalezione w materiałach roboczych. Nie są w całości zintegrowane ze staging. Zachować istniejące repozytoryjne **D077–D083**. Plan: lokalne D077–D100 → **D084–D107**, po ponownej kontroli zajętych ID. Zmieniać odwołania według źródła i znaczenia, bez globalnego zastępowania numerów.

Do publicznego repo trafiają zredagowane wymagania i dokumentacja techniczna. Sekrety, rachunki bankowe, prywatne numery alertów/kierowcy, dokumenty własności i tożsamości oraz dane gości pozostają poza repo. Materiały operacyjne przekazywać bezpiecznym kanałem, nie w publicznym PR.

## 7. Kolejność dla Konrada

1. Otworzyć PR #34 oraz ten dokument; pobrać aktualny stan GitHuba, sprawdzić branch/status i instrukcje AGENTS.md / CLAUDE.md / DECISIONS.md. Zabezpieczyć lokalne zmiany.
2. Zintegrować dokumenty i fakt **40,41 m²**; rozstrzygnąć kolizję numeracji.
3. Połączyć prace spaceru z PR #33 i stylistykę/galerię z PR #34; przejrzeć film i ustalić hosting.
4. Odebrać od Roberta nowe multimedia i uzupełnić przewodnik po sprawdzeniu nazw, tras i cen.
5. Doprecyzować bramkę USD, testy reguł rezerwacji i wymagane przeglądy prawne. Migracje wyłącznie nowe, stosowane ręcznie przez człowieka.
6. Wykonać wymagane lint, typecheck, test, build i testy funkcjonalne integracji; ręczne scalenie do staging przez uprawnioną osobę. Produkcja wyłącznie odrębnie zatwierdzonym procesem.

Robert i Konrad mogą korzystać z **tego samego linku GitHub do tego dokumentu** oraz **tego samego podglądu gałęzi**. Dokument przygotowano do przekazania; nie wysłano wiadomości do Konrada przez zewnętrzny kanał.
