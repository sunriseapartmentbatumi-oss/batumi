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

## Kolejny krok – po dostarczeniu linków i grafik

- [ ] Robert dostarcza dwa dokładne linki zewnętrzne (Allianz i Generali) i grafiki sprzedażowe wraz z potwierdzeniem uprawnień do ich wykorzystania.
- [ ] Sprawdzić zakres terytorialny (Gruzja), zdrowotny/NNW, sumy/limity, możliwość objęcia wszystkich turystów i całego okresu, treść wymaganych danych oraz automatyczne udostępnienie polisy w j. gruzińskim lub angielskim. Wymaga potwierdzenia konkretnego produktu, bez gwarantowania zgodności przed weryfikacją.
- [ ] Dodać dwie karty/linki z grafikami w tym samym panelu. Zakup dokonywany samodzielnie przez klienta na zewnętrznym serwisie, bez przekazywania danych z Sunrise i bez pobierania płatności przez Sunrise.
- [ ] Ustalić charakter linków (informacyjne, partnerskie/afiliacyjne itd.) i ewentualne właściwe oznaczenia oraz wymagania dystrybucyjne przed publikacją. Nie wstawiać pustych linków ani niepotwierdzonych obietnic.
- [ ] Sprawdzić aktualność wymogów, widok PL/EN na desktopie i telefonie, odsyłacze, dostępność klawiaturową oraz CI. Publikacja produkcyjna osobno po zgodzie Roberta/Konrada.
