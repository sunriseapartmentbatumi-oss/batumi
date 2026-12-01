# SUNRISE BATUMI — status projektu na 01.12.2026

Źródło: ustalenia Roberta w rozmowie projektowej i sprawdzenie GitHuba. Dokument przekazania dla Konrada. Nie jest finalnym regulaminem ani dowodem wdrożenia opisanych funkcji. Dane osobowe, dokumenty własności, numery prywatne i dane rachunków pozostają poza repozytorium.

## Stan repozytorium i podglądu

- Bazą pracy jest staging; produkcja main wymaga osobnego procesu zatwierdzenia. Agent nie merguje i nie wykonuje force-pusha.
- PR #33 „Spacer fotograficzny apartamentu — podgląd testowy” pozostaje otwarty i niescalony podczas aktualizacji: https://github.com/sunriseapartmentbatumi-oss/batumi/pull/33
- Podgląd fotograficzny: https://batumi-git-feat-spacer-fotograficzny-2026-12-01-batumi1.vercel.app/#pokoje — podczas wcześniejszej kontroli sekcja była dostępna. To osobny preview, nie potwierdzenie wdrożenia pod stałą domeną testową.
- Stały adres testowy wskazany przez właściciela: https://test.sunriseapartmentbatumi.pl
- Film został według Roberta przekazany Konradowi. Nie potwierdzono jego umieszczenia na hostingu ani podłączenia na stronie.
- Kod opcjonalnego odtwarzacza oczekuje APARTMENT_TOUR_VIDEO_URL (publiczny HTTPS URL MP4); bez konfiguracji film jest ukryty.
- Gałąź modelu feat/spacer-3d-2026-12-01 nie jest docelowym wariantem. Wybrano prawdziwe fotografie i film, bez przedstawiania ich jako panoramy 360° lub skanu.
- Nie wykonano pełnych lokalnych kontroli projektu w dotychczasowych pracach. CI i testy aktualnej wersji trzeba sprawdzić przed scaleniem. Dostępny jest obecnie zlokalizowany runtime z Git, Node, Python i pnpm; wcześniejszy brak systemowych narzędzi nie oznacza trwałego braku możliwości lokalnej pracy.

## Dokumentacja do zintegrowania

- docs/plan-integracji-2026-12-01: docs/INTEGRATION-PLAN-2026-12-01.md.
- docs/zasady-pobytu-2026-12-01: docs/BOOKING-RULES-UPDATE-2026-12-01.md, w tym zaakceptowana aktualizacja zastępująca sprzeczne wcześniejsze zasady.
- feat/spacer-fotograficzny-2026-12-01: docs/SPACER-FOTOGRAFICZNY.md i kod prezentacji.
- Materiały robocze poprzedniej sesji obejmują pełne lokalne D077–D100 i zmieniony rejestr faktów. Nie są w całości zintegrowane z repo.
- Zachować istniejące repozytoryjne D077–D083. Lokalny blok przesunąć o +7 na D084–D107 po ponownej kontroli zajętych numerów. Odwołania zmieniać według źródła, bez globalnego zastępowania.
- Nowe ustalenia z tego statusu wymagają kolejnych wolnych ID. Ten plik nie nadpisuje historii decyzji; wskazuje wymagania do jej integracji.

## Potwierdzone wymagania właściciela

### Oferta i pobyt

- Powierzchnia rejestrowa: 40,41 m². Balkon około 6 m² poza tą powierzchnią według oświadczenia właściciela. Zastępuje wcześniejszy opis 42 m² wewnątrz. Nie publikować wyjaśnienia o sposobie pomiaru jako ogólnej zasady prawa gruzińskiego.
- Minimum 2 noclegi. Brak kaucji na obecnym etapie.
- Maksymalnie 3 dorosłych albo 2 dorosłych i 2 dzieci.
- Zameldowanie od 14:00 czasu Batumi; wcześniejszy dostęp indywidualnie. Nocny odbiór w recepcji zgodnie z uzgodnionym terminem pobytu, nie automatyczny dostęp przed jego rozpoczęciem.
- Wymeldowanie indywidualne; do 11:00, jeśli kolejny pobyt rozpoczyna się tego samego lub następnego dnia.
- Sezon: od 25 października do ostatniego wymeldowania 5 maja; ostatni nocleg 4/5 maja.
- Dotychczas ustalona cena 50 USD/noc za apartament dotyczy wyłącznie okresu 29.11.2026–wymeldowanie 05.05.2027. Nie rozszerzać jej na kolejne sezony.
- Potwierdzone wyposażenie i treści oferty pozostają zgodne z wcześniejszymi materiałami; zdjęcia i projekt wyglądu wymagają osobnego etapu. Nie dodawać niepotwierdzonych faktów.

### Terminy i rezerwacje

Strefa czasu prezentacji: Asia/Tbilisi. Podawać konkretne daty i godziny.

- Blokada nowego zgłoszenia maksymalnie 24 godziny od zapisu; potwierdzanie przez gospodarza w dotychczas ustalonym procesie. Integracja z nową bramką wymaga zaprojektowania zgodnych przejść statusów — nie zakładać, że dowolna wpłata zastępuje wszystkie warunki potwierdzenia.
- Pierwsze 30% do 23:59 trzeciego dnia kalendarzowego po dniu potwierdzenia; pozostałe 70% do 23:59 dnia 14 dni kalendarzowych przed datą przyjazdu.
- Jeśli dopłata przypada wcześniej, 100% do tego wcześniejszego terminu.
- Last minute po granicy dopłaty, minimum dwa dni kalendarzowe przed datą przyjazdu; pełna płatność w 24 godziny zgodnie z wcześniejszymi ustaleniami. Formalności dokumentowe pozostają w zaparkowanym obszarze prawnym.
- Do 23:59 oznacza pełną ostatnią minutę dnia, technicznie przed 00:00 kolejnego dnia.
- Wcześniejsza reguła potwierdzenia ręcznego przelewu nie jest docelowym źródłem statusu wpłat. Docelowy status pochodzi z integracji płatniczej; tryb przejściowy ustala Konrad.

### Anulowanie, zwroty, szkody

- Bezpłatne anulowanie do terminu dopłaty włącznie; decyduje dotarcie wiadomości do wskazanego systemu/skrzynki, nie odczyt przez gospodarza.
- Później, przed dniem przyjazdu: potrącenie do 30% ceny całego pobytu, ograniczone uzasadnioną stratą.
- W dniu przyjazdu/no-show: uzasadniona strata maksymalnie do ceny pobytu, z uwzględnieniem zaoszczędzonych kosztów i ponownej sprzedaży noclegów. Zastępuje automatyczne zatrzymywanie całości.
- Należne zwroty bez zbędnej zwłoki, maksymalnie 14 dni kalendarzowych od skutecznego anulowania, dzień otrzymania jako dzień zerowy. Zastępuje wcześniejsze 30 dni.
- Odpowiedzialność rezerwującego w granicach prawa za szkody swoje i osób objętych rezerwacją: udokumentowane, uzasadnione koszty, wcześniejszy stan i zużycie uwzględnione. Bez normalnego zużycia, wcześniejszych uszkodzeń i niezawinionych awarii. Dokumentacja szkody i możliwość stanowiska gościa; bez automatycznych obciążeń i arbitralnych kar.
- Akceptacja właściciela nie zastępuje przeglądu prawnego ani ustalenia prawa właściwego.

### Płatności — aktualny kierunek, integracja niepotwierdzona

- Cena i należność za pobyt zawsze w USD, także dla klientów z Polski.
- Docelowo bramka płatnicza z automatycznym potwierdzaniem wpłat. Konrad wybiera i weryfikuje dostawcę, umowę oraz integrację z TBC; Przelewy24 są pożądanym kanałem dla klientów z Polski, ale zgodność z USD nie została potwierdzona.
- Według właściciela rachunek TBC obsługuje GEL, USD, EUR i GBP. Nie przesądza to o walutach bramki ani integracji API.
- Nie uruchamiać PLN lub przewalutowania należności na PLN bez nowej decyzji. Bank płatnika może dokonać własnego przewalutowania do USD.
- Docelowo nie oferować ręcznej ścieżki przelewów przez Revolut. Nie oznacza to decyzji o blokowaniu kart wydanych przez Revolut.
- Spóźniona wpłata automatycznie przywraca rezerwację, jeśli termin pozostaje wolny; jeśli zajęty, powiadomienie Roberta, bez przywrócenia. Zastępuje wcześniejszy wymóg ręcznego zatwierdzania przywrócenia.
- Sprawdzenie dostępności i przywrócenie muszą być atomowe; obsłużyć powtórne i opóźnione zdarzenia płatnicze. Konrad doprecyzuje, jaki stan/kwota płatności uruchamia przejście dla różnych typów rezerwacji i jak rozliczyć konflikt terminu. Nie rezerwować zajętych dat.

### Przypomnienia

Właściciel zaakceptował e-mail do gościa 21 dni przed przyjazdem oraz alert e-mail i SMS do gospodarza 14 dni przed przyjazdem, jeśli dokument nie został przekazany recepcji. Dla krótszych rezerwacji potrzebny odrębny harmonogram. Dostawca SMS i konfiguracja po stronie Konrada; odbiorca prywatny, poza repo. Nie uruchamiać przepływu dokumentów bez rozwiązania zaparkowanych kwestii prawnych.

## Dokumenty i dane wynajmującego

Właściciel podał prywatnie dane wynajmującego; adresu zamieszkania i prywatnego telefonu nie publikować przez ten status. Nie traktować numeru kontaktowego jako automatycznego odbiorcy alertów.

Potwierdzony obieg: gość przekazuje dokument gospodarzowi, gospodarz recepcji; gospodarz usuwa swoje kopie, gdy rezerwacja nie dochodzi do skutku albo po zakończeniu pobytu. Otrzymanie i przekazanie również jest przetwarzaniem. Podstawa, minimalizacja, retencja recepcji i informacja dla gościa pozostają otwarte. Robert polecił zaparkować temat. Nie uznawać procedury za zatwierdzoną prawnie, nie dodawać uploadu do formularza.

Wypis własności przejrzano prywatnie, nie dodano do Git. Treść wypisu i oświadczenia właściciela rozróżniać. Kwestie współwłasności, umocowania, umowy zarządzania, statusu obiektu, prawa właściwego i podatków nie zostały rozstrzygnięte prawnie.

## Następne kroki dla Konrada

1. Zintegrować dokumentację, numery decyzji i rejestr faktów z zachowaniem historii; poprawić metraż w PL/EN i wszystkich publicznych miejscach.
2. Dokończyć PR #33: sprawdzić CI i zachowanie na komputerze/telefonie. Film przejrzeć i umieścić na odpowiednim hostingu, skonfigurować odtwarzacz. Nie scalać starego modelu 3D jako docelowej prezentacji.
3. Potwierdzić wykonalność płatności USD: dostawca, Przelewy24, TBC, opłaty, zwroty i weryfikowane zdarzenia płatnicze. Nie przedstawiać integracji jako działającej przed jej wdrożeniem.
4. Wdrożyć zatwierdzone reguły rezerwacji etapami, bez aktywowania Open. Nowe migracje, ręcznie najpierw staging.
5. Testy: sezon, minimum noclegów, strefa czasu, granice terminów, wygasanie, atomowe przywrócenie, konflikt dat, powtórne webhooki, wpłaty częściowe i zwroty.
6. Wymagane kontrole CLAUDE.md: lint, typecheck, test, build. Publikacja produkcyjna tylko odrębnie zatwierdzonym procesem.

Ten status zapisuje ustalenia. Nie zmienia kodu, bazy, płatności ani opublikowanych warunków.
