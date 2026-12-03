> **ARCHIWUM** – plan z 2026-12-01 (PR #25 scalony); opis spaceru jest wdrożony, zmienna `APARTMENT_TOUR_VIDEO_URL` nadal opisana w `docs/SETUP.md`. Zachowane bez zmian treści poniżej.

# Spacer fotograficzny — 01.12.2026

Ta gałąź zastępuje plan modelu 3D prezentacją realnych zdjęć. Wykorzystuje istniejący RoomTour i 13 zdjęć z public/galeria, bez nowych zależności. Usuwa osobną sekcję zapowiedzi 3D. Gałęzi feat/spacer-3d-2026-12-01 nie należy scalać jako docelowej wersji.

Film źródłowy odnaleziono lokalnie: Sunrise_video.mp4, 29 121 865 bajtów. Nie został przesłany na hosting ani przejrzany pod kątem całej zawartości. Odtwarzacz pojawia się wyłącznie po ustawieniu serwerowej zmiennej APARTMENT_TOUR_VIDEO_URL na publiczny HTTPS URL pliku MP4. Zmienna jest jawnie renderowana jako adres źródła: nie używać sekretów ani wygasających adresów z poufnymi tokenami. Hosting powinien udostępniać video/mp4 i żądania zakresowe. Przed podpięciem obejrzeć film, sprawdzić prywatność i zgodę publikacyjną, kodek, dźwięk i odtwarzanie mobilne. Bez autoplay, preload none.

Nie dodano filmu do publicznego Git ani nie wykonano publikacji. Balkon nie ma jeszcze zdjęć w manifestach; komunikat pozostaje zgodny z dostępnymi zasobami. Użytkownik może przełączać pomieszczenia i zdjęcia istniejącymi kontrolkami, klawiaturą i gestem. Schemat jest nadal poglądowy, nie pomiarowy.

Weryfikacja: przegląd zmian źródłowych; brak npm i działającego lokalnego preview. Kontrole lint/typecheck/test/build oraz testy przeglądarkowe nadal wymagane przed PR zgodnie z CLAUDE.md. Etap foto gotowy jako kod roboczy; film oczekuje hostingu i weryfikacji. Nie nazywać tego spacerem 360° lub skanem.
