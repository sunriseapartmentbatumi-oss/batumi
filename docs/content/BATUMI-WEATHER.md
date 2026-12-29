# Czas i pogoda w Batumi — D120

29.12.2026, zakres: staging, PL/EN.

- Księżyc: istniejąca tekstura `public/moon/lro.webp` z widoczną topografią, tarcza 84 px, przyciemniona część nieoświetlona i dynamiczna maska oświetlenia z SunCalc. Nazwa fazy oraz procent oświetlonej tarczy. Schemat północą w górę, nie odwzorowuje położenia Księżyca nad horyzontem.
- Pogoda: osiem fotorealistycznych ilustracji AI w WebP (nie zdjęcia na żywo z Batumi), wybieranych na podstawie aktualnego symbolu prognozy i pory dnia. W nocy przyciemnione tła zachmurzenia/opadów; przy czystym niebie osobne tło nocne.
- Dane modelowe MET Norway Locationforecast, to samo źródło co wcześniej; prędkość w km/h (przeliczenie z m/s), `wind_from_direction` w stopniach oznacza kierunek **z którego** wieje wiatr. Źródło definicji: https://docs.api.met.no/doc/ForecastJSON.html (29.12.2026). Strzałka i animowany ruch chmur są skierowane **dokąd** wieje wiatr. Mapowanie ekranowe północą w górę, większa prędkość skraca cykl i zwiększa przesunięcie.
- Krople i płatki opadają, a składowa pozioma wiatru zmienia ich odchylenie. Efekt ilustracyjny, nie fizyczny model pogody ani radar. Brak kierunku = brak przesuwania chmur, opady pionowe; cisza wiatrowa poniżej 0,5 km/h. Bez aktualnych danych nie pokazujemy fikcyjnej pogody.
- Animacja CSS, zatrzymywana poza ekranem, respektuje systemowe ograniczenie animacji i ma ręczne włączanie/wyłączanie. Dane odświeżane co 15 minut, stary lub niedostępny pomiar oznaczony jak wcześniej. Jednocześnie pobierane tylko aktualnie używane tło.
- Bez zmian w rezerwacjach, ubezpieczeniach i produkcji. Testy pokrywają dobór obrazów, kierunki, prędkość oraz brak danych.
