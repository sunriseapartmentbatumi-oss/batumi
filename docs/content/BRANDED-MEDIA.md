# Standard oznaczania własnych obrazów Sunrise (D154)

2027-01-01. Robert zaakceptował rozszerzenie D152/D153 na własne grafiki ilustracyjne, w tym generowane wcześniej na jego zamówienie. Naniesiono zatwierdzone logo w pikselach, bez regeneracji obrazu; średnica 11% szerokości, 90% krycia, margines 2% krótszego boku, fizyczny prawy dolny róg we wszystkich językach.

## Zakres

- 7 plików karuzeli (6 scen, w tym dodatkowy pionowy wariant), 6 atrakcji, 4 kafle apartamentu i zasad, 3 ilustracje dojazdu i eSIM, 4 tła sezonowe, 5 posiłków, 8 teł pogodowych, 1 kantor, 1 wizualizacja apartamentu, 1 plakat filmu i 1 grafika udostępniania OG = 41. Wraz z 20 fotografiami/retuszami D152–D153: 61 oznakowanych plików.
- Materiały Allianz/Generali, zasoby NASA Ziemi/Księżyca, mapy, ikony użytkowe, audio i samo wideo bez zmian. Nie oznaczamy materiałów innych właścicieli jako swoich. Oznaczenia AI pozostają widoczne w treści; logo nie zmienia charakteru ilustracji w fotografię dokumentalną.
- Archiwum bez stempla: `media/illustrations/` (nie leży w publicznym katalogu witryny, ale repozytorium jest publiczne); w witrynie `public/sunrise-media/`. Dawne adresy obrazów przekierowują do nowych. Odtworzenie: `bash scripts/stamp-illustrations.sh` (ImageMagick 7). Nie nakładać logo na już oznakowany plik.
- Kafle z nagłówkami mają miejsce na stempel; przy kadrowaniu i zasłanianiu teł przez dane interfejsu nie każde logo musi być widoczne na ekranie, ale pobrany plik zawsze je zawiera. Wideo nie jest znakowane.
- SEO: istniejące opisowe nazwy plików, zlokalizowane ALT zdjęć i głównych ilustracji, sitemap z obrazami dla strony głównej i przewodnika PL/EN/RU. Bez sztucznych fraz w ALT, bez odblokowania stagingu i języków noindex; brak gwarancji pozycjonowania lub rozpoznawania przez Lens.
- Stempel jest środkiem identyfikacji i marketingu, nie blokadą techniczną ani dowodem automatycznej wyłączności autorskiej. Z repo publicznego można uzyskać źródła; źródła przeniesiono do prywatnego archiwum (D155); historia Git i dawne wdrożenia zostają bez zmian (D156: zamknięte, bez realizacji technicznej – realną ochroną są znaki wodne).

Wyłącznie staging; produkcja zgodnie z D033.

## Uzupełnienie 2027-01-01 — prywatne archiwum (D155)

Właściciel zatwierdził przeniesienie 74 plików źródłowych (13 oryginałów, 18 retuszów, 2 kafle fotograficzne, 41 ilustracji) do prywatnego archiwum na Dysku Google konta Sunrise. ZIP ma manifest SHA-256, rozmiary i identyfikatory źródłowe; zawartość sprawdzono przed usunięciem z bieżącej gałęzi. Nie publikować linku do archiwum. Od tej pory źródła należy przechowywać wyłącznie poza repozytorium, a w repo umieszczać wersje z logo. Katalogi źródłowe są ignorowane przez Git. Pobieranie i odtwarzanie tylko przez uprawnionego właściciela: rozpakować archiwum poza repozytorium i uruchomić `bash scripts/stamp-illustrations.sh /ścieżka/do/archiwum/media/illustrations` lub `bash scripts/stamp-gallery.sh /ścieżka/do/archiwum/media/gallery/retouched`. Dla kafli drugi argument `public/apartment-logo`. Skrypty nie są potrzebne do kompilacji.

Usunięcie z bieżącej gałęzi nie usuwa plików z wcześniejszych commitów, gałęzi, PR-ów, forków, cache ani historycznych wdrożeń. Nie wykonywać force push ani zmiany widoczności repozytorium bez odrębnej decyzji Roberta i uzgodnienia z Konradem. Na bieżącym serwisie nie zmieniamy ani jednego oznakowanego pliku ani adresu.
