# Uzupełnienie zasad rezerwacji — 01.12.2026

Źródło: rozmowa z Robertem, właścicielem apartamentu. Zapis ustaleń i propozycji redakcyjnej; nie oznacza wdrożenia w aplikacji ani zatwierdzenia finalnego regulaminu. Nie nadpisuje istniejących decyzji. Przy integracji dopisać nowe decyzje z wolnymi numerami, po uwzględnieniu mapy lokalnych D077–D100 → D084–D107.

## Decyzje właściciela

- Minimalna długość pobytu: 2 doby (2 noclegi).
- Kaucja: na obecnym etapie nie jest pobierana.
- Termin realizacji należnych zwrotów: do 30 dni. Początek liczenia terminu pozostaje do określenia; nie przyjmować go automatycznie.
- Intencja właściciela: osoba dokonująca rezerwacji ponosi koszty zniszczeń i uszkodzeń. Szczegółowy zakres odpowiedzialności wymaga dopasowania prawnego.

## Projekt klauzuli do przeglądu prawnego

Osoba dokonująca rezerwacji odpowiada za szkody w apartamencie i jego wyposażeniu wyrządzone przez nią lub osoby objęte rezerwacją, w zakresie wynikającym z obowiązujących przepisów. Odpowiedzialność obejmuje uzasadnione i udokumentowane koszty naprawy albo wymiany zniszczonych rzeczy, z uwzględnieniem ich wcześniejszego stanu i zużycia.

Zauważone uszkodzenia należy niezwłocznie zgłosić gospodarzowi. Brak kaucji nie zwalnia z odpowiedzialności za wyrządzone szkody.

Nie interpretować intencji jako odpowiedzialności za wcześniejsze uszkodzenia, awarie niezawinione przez gości lub normalne zużycie. Klauzula jest propozycją redakcyjną, nie potwierdzeniem jej skuteczności prawnej. Nie wdrażać automatycznych obciążeń ani potrąceń.

## Integracja techniczna

Po integracji decyzji uwzględnić minimum 2 noclegi w walidacji serwerowej, formularzu i odpowiednich regułach bazy, zachowując istniejący proces nowych migracji i ręcznego wdrażania. Sprawdzić odrzucenie 1 noclegu i akceptację 2 noclegów przy zachowaniu sezonu i dostępności. Brak kaucji nie oznacza dodatkowej opłaty. Nie zmieniano kodu, bazy ani konfiguracji.

Przed publikacją regulaminu rozstrzygnąć prawo właściwe, zakres odpowiedzialności, procedurę dokumentowania szkody, reklamacji i początek terminu zwrotu. Powiązać z istniejącymi decyzjami Open o politykach prawnych; nie zamykać ich samym tym dokumentem.

Źródło pomocnicze do weryfikacji prawnej: Civil Code of Georgia, https://matsne.gov.ge/en/document/view/31702 (dostęp 01.12.2026). Samo źródło nie rozstrzyga prawa właściwego dla umowy.


## Aktualizacja zaakceptowana przez Roberta — 01.12.2026

Poniższe ustalenia zastępują sprzeczne fragmenty powyżej: termin zwrotu do 30 dni, nieokreślony początek terminu, nieokreśloną granicę dwóch dni oraz bezwarunkowe zatrzymywanie całych wpłat przy anulowaniu w dniu przyjazdu/no-show. To zaakceptowane wymagania biznesowe i projekt redakcyjny, nie opinia prawna ani wdrożony regulamin. Kaucja nadal nie jest pobierana, minimum pobytu nadal 2 noclegi.

### Terminy

Wszystkie terminy prezentować w czasie Batumi, strefa IANA Asia/Tbilisi, z konkretną datą i godziną w potwierdzeniu.

- Minimum pobytu: 2 noclegi, liczone jako różnica lokalnych dat wyjazdu i przyjazdu.
- Blokada zgłoszenia: dokładnie 24 godziny od zapisania zgłoszenia.
- Pierwsza wpłata: do 23:59 trzeciego dnia kalendarzowego po dniu potwierdzenia.
- Dopłata: do 23:59 dnia przypadającego 14 dni kalendarzowych przed datą przyjazdu.
- Bezpłatne anulowanie: do tego samego terminu co dopłata, włącznie.
- Jeśli termin dopłaty przypada wcześniej niż termin pierwszej wpłaty, obowiązuje 100% do wcześniejszego terminu zgodnie z poprzednimi ustaleniami.
- Last minute: zgłoszenie po granicy dopłaty, minimum dwa dni kalendarzowe przed datą przyjazdu. Dotychczasowy wymóg 100% i formalności w 24 h pozostaje; bezpieczny kanał dokumentów i obsługa wpłat po wygaśnięciu nadal Open.
- Anulowanie: decyduje chwila dotarcia zgłoszenia do wskazanego systemu lub skrzynki gospodarza, nie odczyt przez gospodarza.
- Dla wpłaty uznaje się termin za zachowany po przekazaniu wiarygodnego potwierdzenia wykonanego przelewu; sama zapowiedź nie wystarcza. Nieodnotowana wpłata potwierdzonego pobytu uruchamia kontakt z Robertem, bez automatycznego anulowania.

Przykład: przyjazd 20 stycznia → dopłata i bezpłatne anulowanie do 6 stycznia godz. 23:59 czasu Batumi. Od 7 stycznia obowiązują późniejsze zasady.

Uwaga implementacyjna: „do 23:59” oznacza całą ostatnią minutę dnia, czyli technicznie chwilę wcześniejszą niż 00:00 kolejnego dnia. Zdarzenie równo w chwili końca 24-godzinnej blokady nie przedłuża jej automatycznie. Nie mieszać dni kalendarzowych z okresami 24-godzinnymi.

### Anulowanie

- Do granicy bezpłatnego anulowania: pełny zwrot.
- Po niej, przed dniem przyjazdu: potrącenie do 30% ceny całego pobytu, ograniczone uzasadnioną stratą.
- W dniu przyjazdu lub przy niestawieniu się: rozliczenie uzasadnionej straty, maksymalnie do ceny pobytu, z uwzględnieniem zaoszczędzonych kosztów i ponownej sprzedaży tych samych noclegów.
- Nie stosować automatycznej utraty całości wpłat niezależnie od okoliczności.

### Zwroty

Należne zwroty realizować bez zbędnej zwłoki, maksymalnie w 14 dni kalendarzowych od otrzymania skutecznego anulowania. Jest to zaakceptowana zasada umowna, a nie twierdzenie, że ustawowy termin odstąpienia dotyczy każdego anulowania noclegu. Dzień otrzymania anulowania traktować jako dzień zerowy; pełny termin kończy się z końcem 14. następnego dnia kalendarzowego. Nie uzależniać początku biegu od przeczytania wiadomości lub uznaniowego zaakceptowania anulowania.

### Szkody

Osoba rezerwująca odpowiada, w granicach obowiązującego prawa, za szkody wyrządzone przez nią oraz osoby objęte rezerwacją. Rozliczenie obejmuje udokumentowane, uzasadnione koszty naprawy lub wymiany, z uwzględnieniem wcześniejszego stanu i zużycia rzeczy. Nie obejmuje normalnego zużycia, wcześniejszych uszkodzeń ani awarii, za które goście nie odpowiadają.

Procedura: dokumentacja stanu przed i po pobycie, opis szkody, kosztorys lub rachunek oraz możliwość przedstawienia stanowiska przez gościa. Bez automatycznych obciążeń i arbitralnego cennika kar.

### Status prawny i pozostałe kroki

Przed finalnym regulaminem potwierdzić podmiot zawierający umowę, jego miejsce zamieszkania/siedzibę, kwalifikację usługi i prawo właściwe. Gruzińska lokalizacja ani język strony samodzielnie nie rozstrzygają wszystkich tych kwestii. Akceptacja właściciela nie zamyka decyzji o prawie właściwym ani nie stanowi zatwierdzenia przez prawnika.

Źródła sprawdzenia z 01.12.2026:
- Gruzińska ustawa o ochronie konsumentów, art. 14 (wyjątek dla terminowego zakwaterowania), 15 (skutki ustawowego odstąpienia), 22 (nieuczciwe warunki): https://matsne.gov.ge/en/document/view/5420598
- Gruziński kodeks cywilny, art. 547 (normalne zużycie przy najmie): https://matsne.gov.ge/en/document/view/31702
- Rzym I, art. 4 i 6 (prawo właściwe, wyjątki i najem krótkoterminowy): https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32008R0593

Nie zmieniono aplikacji, bazy ani opublikowanych zasad. Integracja wymaga nowych, niekolidujących ID decyzji oraz aktualizacji odpowiednich dokumentów i testów granicznych dat, wpłat i anulowania. Wdrożenie przez PR do staging, bez merge'a przez agenta.
