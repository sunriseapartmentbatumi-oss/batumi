# Spacer 3D — integracja robocza

Odzyskany model proceduralny osadzono w istniejącej sekcji #3d, uruchamiany po kliknięciu. Nie jest skanem ani dokumentacją pomiarową. Nie zmieniono zdjęć ani galerii. Wymiary częściowo szacunkowe; brak potwierdzenia długości. Usunięto basen i przycisk widoku morza od wejścia, aby ograniczyć niepotwierdzone obietnice. Krajobraz pozostaje umowny, komunikaty ujawniają prace budowlane. Nie użyto prywatnych multimediów.

Model używa Three.js 0.160.1 z jsDelivr w izolowanym iframe allow-scripts, bez allow-same-origin; pobranie dopiero po kliknięciu. Sterowanie wewnątrz modelu po polsku również na stronie angielskiej, opis zewnętrzny dwujęzyczny. Model można zamknąć, co usuwa iframe i zatrzymuje renderowanie.

Weryfikacja: składnia wewnętrznego JavaScript sprawdzona przez new Function w Node. Nie wykonano testów wizualnych, WebGL ani pełnych npm lint/typecheck/test/build. Przed PR wymagane wszystkie kontrole CLAUDE.md, test desktop/mobile, błędu CDN/WebGL, klawiatury, kolizji i powrotu do strony. Gałąź robocza, nie produkcja. Wdrożenie wymaga przeglądu i ręcznego merge'a.
