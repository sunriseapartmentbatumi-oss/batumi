# Sześć ilustracji i dźwięki bulwaru

## Zakres

Nagłówek przedstawia sześć ilustracji AI w kolejności: artystyczna wyspa, starówka, nocne miasto, napis „I ❤️ BATUMI”, kuchnia adżarska, panorama. Nie są dokumentalnymi fotografiami ani potwierdzeniem rzeczywistej zabudowy. Wspólny podpis wyjaśnia to bezpośrednio w nagłówku. Galeria apartamentu zachowuje autentyczne zdjęcia.

Pliki WebP znajdują się w `public/batumi-ai`. Oryginały PNG zachowano w materiałach lokalnych. Ilustrację napisu „I ❤️ BATUMI” opracowano na podstawie zdjęcia przekazanego przez właściciela. Ma osobny pionowy kadr, który pozwala pokazać cały napis na wąskim ekranie.

Slajdy zmieniają się co 6 sekund; dostępna pauza, strzałki i wybór slajdu. Preferencja ograniczenia ruchu wyłącza automatyczną zmianę. Nazwa obiektu pozostaje Sunrise Apartment Batumi; w haśle występuje Sunrise Apartment.

## Dźwięki bulwaru

68-sekundowy miks stereo łączy fale na kamienistym brzegu, śmiech dzieci bawiących się nad wodą i cichy gwar rozmów przy straganach. Fale są o 4 dB ciszej względem poprzedniego miksu. W tle słychać cichy szum miasta i autorską melodię na syntetyzowanych strunach inspirowanych chonguri, instrumentem obecnym w tradycji Adżarii. Miks łączy nagrania z różnych miejsc w scenę inspirowaną bulwarem w Batumi. [Chonguri w muzyce gruzińskiej](https://geofolk.ge/en/article/chonguris-tavgadasavali/101/)

Strona przy wczytaniu próbuje odtworzyć w pętli plik `public/audio/dzwieki-bulwaru.mp3`. Przycisk „Wyłącz dźwięki bulwaru” zatrzymuje odtwarzanie. Jeśli przeglądarka zablokuje autoodtwarzanie, można je uruchomić przyciskiem „Włącz dźwięki bulwaru”. Start filmu i ukrycie karty zatrzymują dźwięk. Powrót do karty pozwala wznowić go przyciskiem.

Nagrania użyte w miksie (CC0):

- LPA134 — [Ocean waves on small pebbles](https://freesound.org/people/LPA134/sounds/547232/)
- kkenny101 — [Gentle Ocean Waves Loop](https://freesound.org/people/kkenny101/sounds/852826/)
- simgo — [Soft City Park Ambience](https://freesound.org/people/simgo/sounds/380687/)
- Awesoman — [Outdoor crowd noise](https://freesound.org/people/Awesoman/sounds/129344/)
- bassimat — [Water Splashing and Kids Laughing at the Sea in Puglia Italy #01](https://freesound.org/people/bassimat/sounds/861415/)
- medyk3D — [Child's laugh 1](https://freesound.org/people/medyk3D/sounds/616088/) i [Child's laugh 2](https://freesound.org/people/medyk3D/sounds/616087/)
- kayaker25 — [urbanmarket2](https://freesound.org/people/kayaker25/sounds/849935/)
- tomhannen — [Turkish Bazaar market ambient sounds](https://freesound.org/people/tomhannen/sounds/698089/)

## Wdrożenie

Podgląd z gałęzi style/sunrise-apartment-hero, PR #34 do staging. Bez merge'a i zmian produkcji. Stała domena testowa otrzyma zmiany dopiero po ręcznym scaleniu. Wyniki kontroli należy odczytać z aktualnego CI; nie traktować samego podglądu jako pełnej walidacji logiki rezerwacji.

## Układ zdjęć — 2026-12-02

Pole tekstowe zajmuje dokładnie dolne 24% wysokości kadru. Dłuższy opis przewija się wewnątrz pola (także klawiaturą po ustawieniu fokusu). Górne 76% pozostaje bez tekstu i rozmycia. Sterowanie slajdami, muzyka i atrybucja znajdują się pod zdjęciem, poza kadrem.

Paleta uzupełniona o morski turkus, ciepły piasek i przygaszone złote akcenty. Nagłówki: Cormorant Garamond; tekst: Manrope, oba z obsługą polskich znaków i font-display swap przez next/font.
