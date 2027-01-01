# Subtelne oznaczenia marki Sunrise — D158

1.01.2027, zakres staging. Aktualizacja parametrów D152–D154 zgodnie z poleceniem Roberta:
- 54 własne zdjęcia i ilustracje: znak o średnicy 10% szerokości obrazu, krycie 40%.
- 7 głównych ilustracji karuzeli (w tym wariant pionowy): dotychczasowe 11% szerokości, krycie 40%.
- Wszystkie: fizyczny prawy dolny róg, margines 2% krótszego boku. Znak wbudowany w piksele na podstawie materiału źródłowego, bez ponownego stemplowania.

Zachowano wszystkie 61 publikacyjnych ścieżek i wymiary obrazów. Przegląd plansz kontaktowych całego zestawu potwierdził subtelniejszą widoczność logo. Górny pasek, logo w nagłówku, favicon, cudze materiały, mapy, grafiki NASA, audio i wideo pozostają bez zmian. Bez modyfikacji historii Git, konfiguracji Vercel, Supabase ani mechaniki rezerwacji.

Aktualizacja skryptów ImageMagick: domyślna średnica 10%, opcja 11% dla karuzeli; jednolite krycie 40%. Lokalnie potwierdzono poprawność składni powłoki, kompletność i zgodność wymiarów obrazów. Pełny łańcuch npm w tym środowisku zatrzymał się na braku lokalnego eslint; kontrola CI przed scaleniem obowiązkowa.

D159: docelowo francuski (fr-FR), japoński (ja-JP), chiński uproszczony (zh-CN). Osobna implementacja pełnej lokalizacji i weryfikacja; bez uruchamiania niekompletnych wersji. Produkcji nie scalano.

Kontrola staging po wdrożeniu wykazała, że przeglądarka i optymalizator obrazów mogą wyświetlać poprzednie wersje z pamięci podręcznej mimo nowej zawartości pliku. Dodano parametr wersji `v=20270101-40` do adresów własnych obrazów w UI, CSS i metadanych OG. Ścieżki kanoniczne i sitemap pozostają bez zmian, podobnie jak poprzednie przekierowania i materiały innych właścicieli.

## 02.01.2027 — D160: krycie 50%
Robert potwierdził 50% krycia wszystkich 61 znaków wodnych (nie zmiana jasności zdjęć). Średnica bez zmian: 10% dla 54 obrazów, 11% dla 7 obrazów karuzeli; fizyczny prawy dolny róg, margines 2% krótszego boku. Zrekonstruowano ze źródeł prywatnych, bez podwójnego stemplowania. Próbna rekonstrukcja parametrów 40% przed zmianą dała identyczny SHA-256 i RMSE = 0. Lokalnie zweryfikowano 61 ścieżek, wymiary, wybrane obrazy na planszy kontaktowej. Wersja adresów w UI: v=20270102-50. Logo nagłówka, favicon, cudze obrazy, NASA, mapy, materiały wideo bez zmian. Nie dodano oryginałów do repozytorium i nie aktualizowano produkcji.
