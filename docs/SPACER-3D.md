# Spacer 3D — stan przekazania 01.12.2026

Gałąź feat/spacer-3d-2026-12-01, integracja w istniejącej sekcji #3d. Przycisk uruchamia iframe z modelem, zamknięcie usuwa iframe i zatrzymuje renderowanie. Nie zmieniano galerii ani zdjęć. Bez merge i produkcji.

Model proceduralny, nie skan; wymiary częściowo szacunkowe. Usunięto basen i przycisk widoku morza od wejścia; krajobraz umowny, ujawniono prace budowlane. Nie użyto prywatnych multimediów. Three.js 0.160.1 pobierany z jsDelivr po kliknięciu, iframe sandbox allow-scripts bez allow-same-origin. Wewnętrzne sterowanie PL również w wersji EN.

Poprawki: inicjalizacja widoku z góry ukrywa ściany, skorygowano kierunek obrotu i przeciągania, obsługę wielkich liter WASD, anulowania gestów i utraty widoczności. Kontrolki minimum 44px.

Wykonano sprawdzenie składni JavaScript przez new Function w Node. To nie jest test zachowania. Nie wykonano testów wizualnych/WebGL ani npm lint/typecheck/test/build. Próba serwera podglądu zakończyła się listen EPERM, a przeglądarka blokuje protokół file. Nie obchodzono ograniczeń.

Do zamknięcia etapu przez Konrada: checkout tej gałęzi w środowisku z npm, pełne kontrole CLAUDE.md, uruchomienie preview i testy desktop/mobile; widoki, przejście między strefami, kolizje, kierunki klawiszy, dotyk, zamknięcie, brak WebGL i niedostępny CDN. Zweryfikować model z właścicielem; pozostałe wymiary nie są pomiarem. Pełny spacer fotorealistyczny wymaga osobnego materiału i nie został wykonany. Po zielonych kontrolach PR do staging, ręczny merge przez człowieka. Etap pozostaje weryfikacyjnie otwarty.
