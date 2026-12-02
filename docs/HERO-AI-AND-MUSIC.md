# Sześć ilustracji i opcjonalna muzyka

## Zakres

Nagłówek przedstawia sześć ilustracji AI w kolejności: artystyczna wyspa, starówka, nocne miasto, wejście La Quinta by Wyndham, kuchnia adżarska, panorama. Nie są dokumentalnymi fotografiami ani potwierdzeniem rzeczywistej zabudowy. Wspólny podpis wyjaśnia to bezpośrednio w nagłówku. Galeria apartamentu zachowuje autentyczne zdjęcia.

Pliki WebP znajdują się w public/batumi-ai. Oryginały PNG zachowano w materiałach lokalnych. Ilustracja hotelu została opracowana na podstawie oficjalnego zdjęcia Wyndham: https://www.wyndhamhotels.com/content/dam/property-images/en-us/lq/ge/others/batumi/53588/53588_exterior_view_2.jpg . Edycja AI nie usuwa praw do referencji; uprawnienia do jej wykorzystania wymagają potwierdzenia przed finalną publikacją. Zapis i podgląd są na zlecenie właściciela, nie stanowią oświadczenia o uzyskaniu licencji.

Slajdy zmieniają się co 6 sekund; dostępna pauza, strzałki i wybór slajdu. Preferencja ograniczenia ruchu wyłącza automatyczną zmianę. Nazwa obiektu pozostaje Sunrise Apartment Batumi; w haśle występuje Sunrise Apartment.

## Muzyka

Autorska kompozycja proceduralna: cztery spokojne akordy i łagodnie wybrzmiewające sinusoidalne tony. Nie jest nagraniem fortepianu ani gruzińską muzyką tradycyjną. Web Audio uruchamiane dopiero po przycisku, bez pobierania nagrań, autoplay, analityki i zależności zewnętrznych. Głośność ograniczona. Wyłączenie zamyka AudioContext, usuwa timer; start filmu lub ukrycie karty również wyłącza muzykę. Powrót nie włącza jej samoczynnie. Odtwarzanie niedostępne podczas aktywnego filmu.

## Wdrożenie

Podgląd z gałęzi style/sunrise-apartment-hero, PR #34 do staging. Bez merge'a i zmian produkcji. Stała domena testowa otrzyma zmiany dopiero po ręcznym scaleniu. Wyniki kontroli należy odczytać z aktualnego CI; nie traktować samego podglądu jako pełnej walidacji logiki rezerwacji.

## Układ zdjęć — 2026-12-02

Pole tekstowe zajmuje dokładnie dolne 24% wysokości kadru. Dłuższy opis przewija się wewnątrz pola (także klawiaturą po ustawieniu fokusu). Górne 76% pozostaje bez tekstu i rozmycia. Sterowanie slajdami, muzyka i atrybucja znajdują się pod zdjęciem, poza kadrem.

Paleta uzupełniona o morski turkus, ciepły piasek i przygaszone złote akcenty. Nagłówki: Cormorant Garamond; tekst: Manrope, oba z obsługą polskich znaków i font-display swap przez next/font.
