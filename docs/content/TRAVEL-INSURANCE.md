# Obowiązkowe ubezpieczenie turystów wjeżdżających do Gruzji

**Ustalenia Roberta i Jima, 28.12.2026.** D110 / D111. Stan: panel informacyjny przygotowany. Robert 28.12.2026 zatwierdził udostępnienie panelu na stronie testowej (staging), jeszcze bez materiałów sprzedażowych; wdrożenie przez PR #86 zgodnie z D075. Publikacja produkcyjna tylko według D033. Linki i grafiki sprzedażowe oczekują na materiały właściciela (plan: 29.12.2026).

## Źródła pierwotne (sprawdzone 28.12.2026)

| Źródło | Wiarygodność / zakres |
|---|---|
| [Rząd Gruzji, rozporządzenie nr 602 z 26.12.2025](https://www.matsne.gov.ge/ka/document/view/6728816) | Oficjalny gruziński dziennik aktów prawnych Matsne; tekst gruziński, art. 1–5 załącznika. |
| [MSZ Gruzji – informacja konsularna](https://geoconsul.gov.ge/en/news/69-1) | Oficjalny komunikat w języku angielskim, potwierdzający wymagania i wyjątki. |
| [Ambasada RP w Gruzji / MSZ, komunikat z 01.01.2026](https://www.gov.pl/web/gruzja/wazne-informacje-dla-podrozujacych-do-gruzji2) | Oficjalny komunikat po polsku, odsyła do obu gruzińskich źródeł. Ostrzega przed możliwą karą finansową. |
| [Ambasada RP – wersja angielska](https://www.gov.pl/web/georgia/information-for-travelers-to-georgia) | Oficjalna informacja dla anglojęzycznych użytkowników. |
| [Gruzińska ustawa o turystyce](https://matsne.gov.ge/en/document/view/6012850) | Art. 12 – obowiązek posiadania ochrony zdrowotnej i wypadkowej; akt prawny w oficjalnym rejestrze. |

## Opracowanie i tłumaczenie sensu przepisów gruzińskich (nie jest tłumaczeniem urzędowym)

Rozporządzenie nr 602 weszło w życie 1.01.2026 r. i ustala minimalny standard ubezpieczenia zdrowotnego oraz wypadkowego dla turystów przekraczających granicę Gruzji. Turysta powinien mieć ważną polisę już przy wjeździe. Funkcjonariusz na przejściu granicznym może sprawdzić dokument. Polisa może pochodzić od uprawnionego zakładu ubezpieczeń z Gruzji lub z zagranicy; wymagana suma to co najmniej 30 000 GEL. Ochrona obejmuje cały pobyt (od wjazdu do wyjazdu, okres ubezpieczenia zdefiniowany do jednego roku). Dokument akceptowany jest papierowo lub elektronicznie, po angielsku albo gruzińsku.

Polisa musi określać strony umowy, terytorium i przedmiot ochrony, daty/czas jej rozpoczęcia i zakończenia, objęte ryzyka, limity/sumę ubezpieczenia oraz składkę wraz z miejscem i terminem płatności.

Wyjątki dotyczą m.in. odpowiednich wiz i paszportów dyplomatycznych oraz służbowych/specjalnych, akredytowanych przedstawicieli misji, placówek i organizacji międzynarodowych (oraz akredytowanych członków rodzin), osób uprawnionych na mocy umów międzynarodowych Gruzji i kierowców realizujących międzynarodowe przewozy drogowe. Szczegóły w art. 1 ust. 3 załącznika i komunikacie MSZ Gruzji.

## Panel strony

- Bezpośrednio pod `BatumiNow` (zegar, pogoda i glob/spacer) oraz nad sekcją apartamentu na stronie głównej PL i EN.
- Jeden panel na całą szerokość kontenera serwisu; na desktopie treść i źródła obok siebie, na mobile jedna kolumna. Bez stałej wysokości i wewnętrznego scrolla.
- Spójna paleta istniejącego serwisu (granat, szampański beż, kość słoniowa) z wyraźnym złotym akcentem oraz tekstem „Obowiązkowy warunek wjazdu”.
- Zwięzłe opracowanie w języku strony, widoczne minimum 30 000 GEL, pełny czas pobytu, język i forma dokumentu, kontrola graniczna i odsyłacze do urzędowych źródeł. Ubezpieczenie nie jest częścią ceny wynajmu ani procesu rezerwacji.
- Komponent `src/components/travel-insurance.tsx`, dołączony do współdzielonego `HomeView`; CSS w `src/app/globals.css`. Nie zmienia płatności za apartament ani modelu danych.

## Banery Allianz i Generali – makieta testowa (D112)

- Robert zlecił dwa oddzielne zmieniające się banery pod panelem informacyjnym, Allianz pierwszy (preferencja właściciela) i Generali drugi; desktop obok siebie, telefon jeden pod drugim.
- Na stagingu neutralna makieta tekstowa, bez oficjalnych logotypów, grafik i linków handlowych, z rotacją co 7 sekund, zatrzymaniem i ręcznym przewijaniem; respektuje ograniczenie ruchu.
- Robert przekazał, że obie docelowe polisy są tłumaczone na gruziński i spełniają warunki Gruzji. To informacja właściciela, nie niezależna weryfikacja produktu: przed aktywacją odsyłaczy sprawdzić konkretny dokument/polisę oraz zakres. Wcześniejsza informacja o języku angielskim pozostaje do wyjaśnienia dla konkretnych produktów; przepisy dopuszczają angielski lub gruziński.
- Po dostarczeniu materiałów przygotować porównanie obu ofert zgodnie z rzeczywistymi warunkami, bez faworyzowania na podstawie niezweryfikowanych parametrów.

## Porównanie wariantów – podgląd staging (D113, 28.12.2026)

- Robert zatwierdził umieszczenie bezpośrednio pod banerami sekcji „Jaki wariant ubezpieczenia jadąc do Gruzji?” w tych samych barwach. Wersje PL/EN, karty responsywne, wspólna skala graficzna kosztów leczenia (5 mln PLN).
- Symulacja: Batumi, 12–18.04.2027 (7 dni), roczniki 1990, 1992, 2017; wypoczynek, bez sportów wysokiego ryzyka, dodatkowych rozszerzeń i kodów rabatowych; żadnych danych rzeczywistych klientów.
- Allianz „Moja podróż”: składki całej rodziny z kalkulacji 28.12.2026: Komfort 109 PLN, Plus 158 PLN, Ekstra 227 PLN, Max 354 PLN. Orientacyjne, nie oferta; dzienna składka na osobę = składka / 21.
- Generali „Z myślą o podróży”: Oszczędny, Optymalny, Elastyczny; kalkulator nie wczytał listy krajów, brak wyceny dla Gruzji. Limity z publicznych materiałów produktowych, wariant Elastyczny – zakres do konfiguracji, nie gotowa wycena. Nie szacować ani nie wpisywać fikcyjnych cen.
- Porównanie kosztów leczenia: Allianz odpowiednio 300 tys., 500 tys., 800 tys., 5 mln PLN; Generali 100 tys., 300 tys., do 5 mln PLN (leczenie i assistance wspólny limit). Pozostałe limity w `src/components/insurance-comparison.tsx`. Transport Allianz bez limitu kwotowego, Generali 10 mln PLN; wszystkie świadczenia według OWU.
- Źródła sprawdzone 28.12.2026: [Allianz OWU od 21.05.2026](https://www.allianz.pl/content/dam/onemarketing/cee/azpl/dokumenty/turystyczne/moja-podroz/2026-05/MP-owu-przewodnik-05-26.pdf), [Generali OWU od 21.05.2026](https://www.generali.pl/media/Ogolne_Warunki_Ubezpieczenia_Generali_z_mysla_o_podrozy_obowiazujace_od_21_05_2026_r_9bc7c53061.pdf). Podgląd nie stanowi rekomendacji zakupowej ani potwierdzenia zgodności konkretnej polisy z przepisami Gruzji.
- 29.12.2026: Robert dostarczy ceny oraz grafiki banerów, docelowe linki zakupu i materiały do weryfikacji. Zestawić oba rzeczywiste warianty na identycznych danych, sprawdzić strefę terytorialną Generali (Gruzja), język i zawartość dokumentu polisy. Dopiero po weryfikacji ustalić ewentualne wyróżnienie preferowanego Allianz i aktywować odsyłacze. Bez zmian na produkcji.

## Rozliczenie leczenia w Gruzji – D114 (28.12.2026)

Robert zwrócił uwagę na ważny aspekt praktyczny: według jego doświadczenia Allianz może po kontakcie potwierdzić odpowiedzialność placówce, a w przypadku Generali pacjent płacił za wizytę, pobrał rachunek i ubiegał się o zwrot po powrocie. Jest to relacja właściciela, nie potwierdzenie ogólnej zasady obu firm ani konkretnej sieci placówek w Batumi.

### Analiza OWU obowiązujących od 21.05.2026

- [Allianz – Moja Podróż (OWU)](https://www.allianz.pl/content/dam/onemarketing/cee/azpl/dokumenty/turystyczne/moja-podroz/2026-05/MP-owu-przewodnik-05-26.pdf): pkt 64–65 – organizacja i pokrycie kosztów niezbędnych świadczeń w nagłym zachorowaniu/wypadku; pkt 71 – możliwość gwarancji płatności lub zaliczki na rzecz placówki do SU i wartości świadczenia. Dotyczy również odpowiednio zorganizowanych wizyt ambulatoryjnych, nie tylko szpitala. Pkt 4 – refundacja, jeśli organizacja nie jest możliwa z przyczyn niezależnych od ubezpieczyciela; pkt 212 – zgłoszenie niezwłocznie, maks. 3 dni od dowiedzenia się o szkodzie; pkt 225–226 – zgłoszenie telefoniczne lub e-mail, pkt 231, 235, 237 – dokumentacja, wybór miejsca i dowody kosztów. Pkt 239–241 – standardowo 30 dni na świadczenie od zgłoszenia, z wyjątkiem wyjaśniania okoliczności. Nie jest to gwarancja bezgotówkowej obsługi w dowolnym miejscu.
- [Generali – Z myślą o podróży (OWU)](https://www.generali.pl/media/Ogolne_Warunki_Ubezpieczenia_Generali_z_mysla_o_podrozy_obowiazujace_od_21_05_2026_r_9bc7c53061.pdf): §12 ust. 1–2 – niezbędne konsultacje, zlecone badania i zabiegi ambulatoryjne, hospitalizacja; §12 ust. 2 pkt 6 – wyraźnie bezpośrednia płatność szpitalowi lub przez przedstawiciela. §15 ust. 3 – telefon do Centrum Pomocy przed działaniami we własnym zakresie, max. 24 h, jeżeli możliwe; ust. 6 – pisemne upoważnienie do pozyskiwania opinii dot. wypadku z wyjątkami; ust. 7 – w razie niezależnej, udokumentowanej przeszkody w kontakcie powiadomić niezwłocznie po jej ustaniu, najpóźniej 7 dni od ustania; ust. 8 – w okolicznościach wskazanych w tym ustępie pisemne roszczenie w 7 dni po powrocie, maks. 45 dni od wypadku, o ile obiektywnie możliwe, dokumentacja medyczna, rachunki i dowody zapłaty. §11 ust. 10–12 – zasadniczo 30 dni od zgłoszenia, wyjątek w razie konieczności wyjaśnienia. [Strona produktu Generali](https://www.generali.pl/dla-ciebie/podroze-zagraniczne) deklaruje możliwość rozliczenia bezgotówkowego i ochronę w placówkach publicznych/prywatnych. Nie wolno twierdzić, że każda wizyta ambulatoryjna wymaga zapłaty.
- [Poradnik KNF „Ubezpieczenia podróżne”, rozdz. V.4](https://www.knf.gov.pl/knf/pl/komponenty/img/Ubezpieczenia_podrozne_co_warto_o_nich_wiedziec_w_praktyce_90531.pdf#page=62): organizacja leczenia nie przesądza bezgotówkowej obsługi; miejscowy usługodawca może nie akceptować gwarancji lub przyjmować ją od konkretnej kwoty.
- Wniosek: Allianz ma wyraźną klauzulę gwarancji/zaliczki dla placówki, Generali wyraźny zapis o bezpośrednim rozliczeniu hospitalizacji oraz szczegółową ścieżkę zwrotu przy samodzielnej płatności. Sam sposób pokrycia kosztów nie uzasadnia jeszcze kategorycznego rankingu. Obie firmy mogą rozliczyć świadczenie zwrotem kosztów.
- Uzupełnienie UI PL/EN: odrębne karty niebieska/czerwona w sekcji porównania, przykład wizyty u ortopedy, zakres ambulatoryjny i szpitalny, formalności refundacji, instrukcja dla osoby bez zapasu środków. Ubezpieczyciel ani Sunrise nie gwarantują możliwości rozliczenia w każdej placówce. Bez opóźniania niezbędnej pomocy w nagłym zagrożeniu zdrowia lub życia.

### Do potwierdzenia przed włączeniem linków sprzedażowych

- [ ] Uzyskać pisemne potwierdzenie obu centrów assistance dla konkretnych produktów i wybranych placówek w Batumi: lekarz ogólny, ortopeda/specjalista, RTG, badania, szpital publiczny i prywatny; czy akceptują gwarancję zapłaty, czy wymagają zaliczki pacjenta, jaki jest próg płatności bezgotówkowej, czy można wskazać alternatywną placówkę.
- [ ] Jakie formularze i dokumenty są konieczne przy refundacji oraz czy w wyjątkowych przypadkach zwrot jest możliwy jeszcze podczas pobytu? Potwierdzić u obu firm; nie obiecywać wcześniejszego zwrotu.
- [ ] Nie publikować na produkcji przed odrębną zgodą Roberta/Konrada i weryfikacją materiałów; decyzja o preferencji Allianz pozostaje oddzielna od ustalonych warunków.

## Kolejny krok – po dostarczeniu linków i grafik

- [ ] Robert dostarcza dwa dokładne linki zewnętrzne (Allianz i Generali) i grafiki sprzedażowe wraz z potwierdzeniem uprawnień do ich wykorzystania.
- [ ] Sprawdzić zakres terytorialny (Gruzja), zdrowotny/NNW, sumy/limity, możliwość objęcia wszystkich turystów i całego okresu, treść wymaganych danych oraz automatyczne udostępnienie polisy w j. gruzińskim lub angielskim. Wymaga potwierdzenia konkretnego produktu, bez gwarantowania zgodności przed weryfikacją.
- [ ] Dodać dwie karty/linki z grafikami w tym samym panelu. Zakup dokonywany samodzielnie przez klienta na zewnętrznym serwisie, bez przekazywania danych z Sunrise i bez pobierania płatności przez Sunrise.
- [ ] Ustalić charakter linków (informacyjne, partnerskie/afiliacyjne itd.) i ewentualne właściwe oznaczenia oraz wymagania dystrybucyjne przed publikacją. Nie wstawiać pustych linków ani niepotwierdzonych obietnic.
- [ ] Sprawdzić aktualność wymogów, widok PL/EN na desktopie i telefonie, odsyłacze, dostępność klawiaturową oraz CI. Publikacja produkcyjna osobno po zgodzie Roberta/Konrada.

## Link Generali przekazany przez Roberta

- Robert przekazał jako poprawny adres: https://form.moje.generali.pl/ubezpieczenia-podrozne/zagraniczne/1795857 . Ten adres jest materiałem wejściowym do dalszej weryfikacji i przygotowania banera Generali.
- Próba otwarcia narzędziem przeglądania nie powiodła się; nie potwierdzono działania kalkulatora, cen, zakresu ani języka dokumentu polisy.
- Link zapisany w dokumentacji; aktywacja banera i publikacja pozostają zgodne z warunkami D111/D112 oraz powyższą listą weryfikacji.

## Składki Generali przekazane przez Roberta

- W kolejności wariantów porównania: Oszczędny 170 PLN, Optymalny 266 PLN, Elastyczny 526 PLN. Uzupełniono porównanie PL/EN na podstawie informacji właściciela.
- Robert potwierdził: ceny za całą rodzinę 2+1 na 7 dni. Zatwierdził udostępnienie zaktualizowanego porównania na stronie testowej przez PR do staging. Dokładna konfiguracja zakresu wariantu Elastyczny nadal wymaga potwierdzenia; sama składka nie potwierdza maksymalnych limitów ochrony.


## Aktualizacja materiałów i linków – 29.12.2026 (D115)

Robert przekazał oba adresy kalkulatorów i materiały zdjęciowe, zlecił opracowanie grafik oraz aktualizację repozytorium i strony testowej. To akceptacja podglądu testowego, nie publikacji produkcyjnej.

- Allianz: https://www.allianz.pl/pl_PL/kalkulator-ubezpieczenia-turystycznego.html?affiliateNumber=238918 (link partnerski, parametr afiliacyjny zachowany).
- Generali: https://form.moje.generali.pl/ubezpieczenia-podrozne/zagraniczne/1795857 (docelowy adres ubezpieczenia podróżnego, zastępuje wcześniejszy niewłaściwy odsyłacz NNW dziecka; jego charakter partnerski do potwierdzenia). Nie wprowadzać danych klienta ani realizować zakupu przez Sunrise.
- Przygotowano 10 ilustracji AI na podstawie zdjęć Roberta: Allianz – rodzinny spacer, przygoda terenowa, rodzina nad morzem, rodzice z dziećmi na plaży, rodzinna zabawa przy brzegu; Generali – para z mapą, podróżny z walizką, fotografująca para, para z lodami, panorama mariny. Formaty źródłowe PNG, wersje webowe WebP 16:9 w `public/insurance/`. Grafiki są ilustracyjne, szczegóły kadrów i znaki mogły zostać przerysowane przez AI; nie przedstawiają apartamentu i nie należy uważać ich za dokumentację Batumi ani oficjalnie zatwierdzone materiały ubezpieczycieli. Nie zawierają obietnic produktu ani poprzednich haseł reklamowych. Przed produkcją potwierdzić prawa do materiałów, zasady użycia marek i zgodność logotypów z oficjalnymi plikami.
- Na stagingu dwa rotujące banery, po 5 zdjęć, rotacja co 6 s; niezależna zmiana, poprzedni/następny, pauza, wstrzymanie na fokusie i hoverze oraz szacunek dla preferencji ograniczonego ruchu. PL/EN, desktop obok siebie, telefon jeden pod drugim. Każdy baner otwiera przekazany kalkulator w nowej karcie; wyraźnie wskazano link partnerski Allianz, zakup poza Sunrise i konieczność sprawdzenia zakresu oraz języka dokumentu.
- Próba odczytu obu dokładnych adresów narzędziem web 29.12.2026 nie powiodła się. Dostępność interaktywnych kalkulatorów oraz wydanie polisy po angielsku/gruzińsku, terytorium Gruzji, wymagane pola dokumentu i warunki świadczeń wymagają dalszego sprawdzenia. Użytkownik może przejść do dostarczonego przez właściciela adresu w podglądzie staging, ale nie gwarantujemy zgodności produktu lub bezgotówkowej obsługi. Przed wdrożeniem produkcyjnym rozstrzygnąć również oznaczenia linków partnerskich i wymogi dystrybucyjne.
- Zachowano dotychczasowe porównanie cen rodziny 2+1 na 7 dni oraz informację z OWU o rozliczeniu leczenia (D113/D114); nie zmieniono treści, modelu danych, rezerwacji ani płatności.
- Wdrożenie tylko przez PR do staging, automatyczny merge po zielonym CI. Brak ręcznego merge i publikacji na main.

**Kontrola przed PR:** lint, typecheck, 127/127 testów (26 plików) i build Next.js zakończyły się poprawnie; w wygenerowanym HTML PL i EN sprawdzono 10 ścieżek grafik, oba dokładne linki i utrzymanie porównania cen. Zdalny status CI/Vercel wymaga potwierdzenia po PR.


## Korekty wizualne po przeglądzie strony testowej – 29.12.2026 (D116)

- Kafel „Oficjalne informacje” wypełnia wysokość panelu na desktopie; tytuł wyróżniono mocniejszym krojem i złotobeżową linią. Na telefonie wysokość dostosowuje się do treści.
- Porównanie wykorzystuje pełną szerokość dostępną w swojej sekcji, bez globalnego ograniczenia szerokości akapitów. Autorski, dyskretny ornament geometryczny w ciepłych szarościach nawiązuje do gruzińskich tkanin; jasne, wyraźne karty utrzymują czytelność. Ostatni kafelek nieparzystego zestawu wariantów rozciąga się na całą szerokość w układzie dwukolumnowym; tor paska sumy ubezpieczenia zachowuje długość toru pozostałych wariantów, żeby ta sama suma nie wyglądała na większą wyłącznie z powodu szerszego kafla.
- Robert zaakceptował wygląd banerów Allianz i Generali; ich grafiki, rotacja, oznaczenia i adresy pozostają bez zmian. Nie zmieniono również cen, warunków, porównania OWU, danych ani logiki.
- W części pogody i zegara zmieniono etykietę otwierającą spacer na „Zobacz apartament od środka” / „Take a look inside the apartment”.
- Zmiany tylko na staging, przez PR i automatyczne scalenie po poprawnym CI; bez publikacji produkcyjnej.


## Zmiana hierarchii strony – 29.12.2026 (D118)

Robert zaakceptował rekomendację Jima, aby strona w pierwszej kolejności prezentowała pobyt w Batumi i apartament, a ubezpieczenie pozostawało praktycznym uzupełnieniem przygotowań do podróży. Dotychczasowa lokalizacja pełnego panelu z D110 zostaje zmieniona: po powitaniu, sekcji BatumiNow/spacerze, czterech kaflach apartamentu z FAQ, galeriach, zasadach, dojeździe, okolicy i zaproszeniu do rezerwacji (#zapytanie) wyświetla się pełna sekcja ubezpieczeń (#ubezpieczenie). Pod BatumiNow znajduje się krótki odnośnik do informacji o obowiązkowym ubezpieczeniu, po polsku i angielsku. Cała zawartość panelu, grafiki Allianz/Generali, źródła, odsyłacze, porównanie i dotychczasowe warunki pozostają bez zmian. Wyłącznie staging, bez publikacji produkcyjnej.
