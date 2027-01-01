# Cztery kafle sekcji Apartament – 29.12.2026 (D117)

Po akceptacji poprzednich zmian Robert poprosił o czwarty kafel FAQ oraz po jednej grafice dopasowanej do nagłówków trzech dotychczasowych kafli i FAQ, analogicznie do wizualnego charakteru banerów ubezpieczeniowych.

- Przestrzeń do odpoczynku – obraz AI opracowany na podstawie zdjęcia właściciela strefy dziennej, lameli i sypialni (`galeria-retusz/apartament-widok-ogolny.jpg`).
- Wyposażenie – obraz AI opracowany na podstawie zdjęcia aneksu kuchennego (`galeria-retusz/aneks-blat.jpg`); widoczne urządzenia odpowiadają materiałowi wejściowemu.
- W cenie pobytu – ilustracja AI pościeli, ręczników i szlafroka, inspirowana zdjęciem sypialni (`galeria-retusz/sypialnia-lozko.jpg`).
- FAQ – ilustracja AI podróżników planujących wyjazd. Nie przedstawia rzeczywistego apartamentu, gości ani widoku z jego okien.

Cztery zoptymalizowane pliki WebP 1280 × 720 w `public/apartment/`, bez rotacji, po jednym obrazie na kafel. Nagłówki stanowią tekst HTML, nie są częścią ilustracji. Ciepła paleta beżu, granatu i drewna odpowiada wystrojowi apartamentu. Oznaczenie źródła i charakteru ilustracji pod sekcją oraz na stronie źródeł zdjęć. Drobne detale grafik AI mogą różnić się od rzeczywistych zdjęć; galeria pozostaje bez zmian.

FAQ obejmuje siedem pytań o liczbę gości, odległość od plaży, nocne przyjazdy i godziny pobytu, zwierzęta, parking, wyposażenie tekstylne i sprzątanie oraz sposób wysłania zapytania. Wszystkie odpowiedzi oparte na aktualnych publicznych treściach PL/EN; nie wprowadzono nowych cen, warunków ani reguł biznesowych. Odpowiedzi są rozwijane przez natywne `details/summary` (obsługa klawiaturą). Zachowano dotychczasowe trzy bloki treści, banery i porównanie ubezpieczeń.

Wyłącznie staging – publikacja produkcyjna wymaga odrębnej decyzji zgodnie z D033/D075.


## Dwa ilustrowane kafle zasad pobytu – 29.12.2026 (D119)

Robert zlecił dopasowanie dwóch kafli sekcji Zasady pobytu do wyglądu wcześniejszych czterech. Użyto wspólnego komponentu karty, szerokiego obrazu 1280 × 720 WebP z nagłówkiem HTML na granatowym gradiencie i tej samej siatki dwóch kolumn (jedna na telefonie). Pierwsza ilustracja przedstawia rodzinę z dzieckiem i małym psem podczas spaceru nad morzem, druga – podróżnych przyjmujących kartę w wyobrażonej recepcji. Obie grafiki są ilustracyjne, wygenerowane przez AI; nie stanowią zdjęć realnych gości, promenady ani recepcji. Oznaczenie w sekcji i na stronie źródeł zdjęć PL/EN. Zachowano wszystkie dotychczasowe akapity i nagłówki, kolejność D118, ceny, dane i logikę rezerwacji. Pliki: public/apartment/zasady-rodzina.webp i public/apartment/przyjazd-wyjazd.webp. Wdrożenie wyłącznie na staging.

## Uzupełnienie 2027-01-01 (D153)

Dwa obrazy faktycznie oparte na oryginalnych zdjęciach właściciela (Przestrzeń i Wyposażenie) otrzymały identyczny znak wodny jak galeria D152. Pliki źródłowe WebP bez stempla zachowano w `media/gallery/features/`, oznakowane w `public/apartment-logo/`; dawne adresy przekierowują do nowych. Rozmiary 1280 × 720, logo 141 px, krycie 90%. Nagłówki tych dwóch kafli nie zakrywają prawego dolnego rogu. Ilustracje tekstyliów, FAQ, zasad, atrakcji i mapy nie są fotografiami apartamentu i pozostają bez zmian. Reprodukcja: `bash scripts/stamp-gallery.sh media/gallery/features public/apartment-logo`. Wyłącznie staging.

## Uzupełnienie 2027-01-01 (D155)

Źródła dwóch fotografii kafli przeniesiono do prywatnego archiwum Dysku Google Sunrise. Odtwarzanie po rozpakowaniu poza repo: `bash scripts/stamp-gallery.sh /ścieżka/do/archiwum/media/gallery/features public/apartment-logo`. Publiczne wersje oznakowane bez zmian.
