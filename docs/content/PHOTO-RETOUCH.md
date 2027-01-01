# Opracowanie zdjęć apartamentu i balkonu — 2026-12-01

Na prośbę Roberta przygotowano wersje zdjęć z retuszem generatywnym AI: światło, kolor, czytelność detali i perspektywa. Oryginały wnętrza pozostają w `public/galeria/`, a strona korzysta z osobnych plików w `public/galeria-retusz/`. Retusz generatywny może zmienić drobne szczegóły; informacja widoczna przy galerii PL/EN. Materiały wymagają porównania z rzeczywistym stanem przed publikacją produkcyjną.

Galeria przeplata pomieszczenia i widoki, aby podobne ujęcia nie następowały po sobie. Zakładka „Balkon i widok” zawiera cztery kadry przekazane przez właściciela. Zachowano budynki, dźwigi i budowy. Na dodatkową prośbę właściciela przygotowano wariant AI z uwydatnieniem gór oraz delikatnym powiększeniem pasma (około 10% w poleceniu). Jest to artystyczna korekta widoku, a nie dokumentacja jego dokładnej skali.

Piąty przekazany materiał przedstawia basen. Jego źródło, aktualność i dostępność udogodnienia nie są potwierdzone. Opracowana kopia pozostaje w materiałach roboczych, poza ofertą i galerią potwierdzonego widoku z balkonu. Nie stanowi obietnicy dostępu do basenu.

Narzędzie: wbudowany ImageGen, osobna edycja każdego pliku. Polecenia: konserwatywny retusz fotograficzny, neutralne kolory, wyrównanie ekspozycji; bez dodawania wyposażenia, zmiany geometrii obiektu i usuwania budów. Dla gór dodatkowo lokalny kontrast i redukcja zamglenia, z zachowaniem rozpoznawalnej sylwetki; niewielkie powiększenie pasma według osobnej dyspozycji właściciela.

Wdrożenie wyłącznie w podglądzie gałęzi PR #34. Bez merge'a i bez wdrożenia produkcyjnego.

## Uzupełnienie 2026-12-02

Dodano zdjęcie umywalki, lustra i ściennej suszarki do włosów. Retusz ImageGen: wyrównanie światła i kolorów, redukcja prześwietleń, korekta perspektywy oraz usunięcie odbicia fotografującego. Zdjęcie i opis suszarki dodano do łazienki oraz galerii PL/EN. Oryginał zachowany lokalnie u właściciela.

## Uzupełnienie 2027-01-01 — znak wodny Sunrise (D152)

Właściciel zatwierdził kolorowe godło Sunrise z adresem sunriseapartmentbatumi.pl na wszystkich 18 zdjęciach galerii (również 4 ujęcia balkonu wcześniej opracowane AI). Bez ponownego retuszu: istniejący JPEG jest podstawą, a oryginalny plik PNG logo jest dokładnie skalowany i nakładany w prawym dolnym rogu. Średnica 11% szerokości, krycie 90%, margines 2% krótszego boku. Fotografie zachowują kadry, rozmiary i dotychczasowe teksty alternatywne.

Nieznakowane fotografie z dawnych `public/galeria/` i `public/galeria-retusz/` zostały zachowane bez zmiany bajtów w `media/gallery/originals/` i `media/gallery/retouched/`. Publiczna galeria, miniatury, powiększenie i spacer zdjęciowy używają `public/galeria-logo/`. Dawne adresy JPG przekierowują do oznakowanych wersji; film i pozostałe grafiki bez zmian. Nowe zdjęcia dodajemy do katalogu źródłowego i uruchamiamy `bash scripts/stamp-gallery.sh` (ImageMagick 7), następnie aktualizujemy manifest galerii. Ochrona ma charakter brandingowy, nie DRM; wcześniej pobrane kopie, historia repo i pamięci podręczne pozostają poza kontrolą strony.

## Uzupełnienie 2027-01-01 (D155)

Źródła bez logo przeniesiono do prywatnego archiwum Dysku Google Sunrise; 13 oryginałów i 18 retuszów zweryfikowano bajtowo. Nie przechowywać ich w publicznym repo. Nowe oznakowane zdjęcia generować z katalogu poza repo: `bash scripts/stamp-gallery.sh /ścieżka/do/archiwum/media/gallery/retouched`. Dawne adresy publicznych zdjęć nadal przekierowują do wersji z logo. Historia Git zostaje bez zmian (D156: zamknięte, bez realizacji technicznej).
