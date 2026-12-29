# Czas i pogoda w Batumi — D120

29.12.2026, zakres: staging, PL/EN.

- Księżyc: istniejąca tekstura `public/moon/lro.webp` z widoczną topografią, tarcza 84 px, przyciemniona część nieoświetlona i dynamiczna maska oświetlenia z SunCalc. Nazwa fazy oraz procent oświetlonej tarczy. Schemat północą w górę, nie odwzorowuje położenia Księżyca nad horyzontem.
- Pogoda: osiem fotorealistycznych ilustracji AI w WebP (nie zdjęcia na żywo z Batumi), wybieranych na podstawie aktualnego symbolu prognozy i pory dnia. W nocy przyciemnione tła zachmurzenia/opadów; przy czystym niebie osobne tło nocne.
- Dane modelowe MET Norway Locationforecast, to samo źródło co wcześniej; prędkość w km/h (przeliczenie z m/s), `wind_from_direction` w stopniach oznacza kierunek **z którego** wieje wiatr. Źródło definicji: https://docs.api.met.no/doc/ForecastJSON.html (29.12.2026). Strzałka i animowany ruch chmur są skierowane **dokąd** wieje wiatr. Mapowanie ekranowe północą w górę, większa prędkość skraca cykl i zwiększa przesunięcie.
- Krople i płatki opadają, a składowa pozioma wiatru zmienia ich odchylenie. Efekt ilustracyjny, nie fizyczny model pogody ani radar. Brak kierunku = brak przesuwania chmur, opady pionowe; cisza wiatrowa poniżej 0,5 km/h. Bez aktualnych danych nie pokazujemy fikcyjnej pogody.
- Animacja CSS, zatrzymywana poza ekranem, respektuje systemowe ograniczenie animacji i ma ręczne włączanie/wyłączanie. Dane odświeżane co 15 minut, stary lub niedostępny pomiar oznaczony jak wcześniej. Jednocześnie pobierane tylko aktualnie używane tło.
- Bez zmian w rezerwacjach, ubezpieczeniach i produkcji. Testy pokrywają dobór obrazów, kierunki, prędkość oraz brak danych.


## D121 — większy zegar i pory posiłków

29.12.2026, staging, PL/EN.

- Zwiększono rozmiar i czytelność godziny i temperatury; responsywna tarcza Księżyca o średnicy do 144 px (Ziemia 188,8 px). Tarcza nadal wykorzystuje istniejącą teksturę, a znormalizowana maska fazy skaluje się wraz z nią.
- Pięć nowych fotorealistycznych ilustracji AI w WebP, dobieranych automatycznie według czasu `Asia/Tbilisi`: śniadanie 06:00–10:59, lunch 11:00–13:59, obiad 14:00–17:59, kolacja 18:00–22:59, spokojna noc 23:00–05:59. Przełączanie co minutę w zależności od zegara; bez karuzeli. 
- To wyłącznie ozdobne inspiracje podróżnicze, nie regulamin godzin posiłków, menu, oferta wyżywienia ani zdjęcia konkretnego lokalu. Przy braku czasu nie pokazujemy zmyślonej pory.
- Bez zmian w pozostałym działaniu pogody, rezerwacjach i produkcji. Testy granic okresów (w tym północ i czas letni w Polsce) oraz maski Księżyca.


## D122 — prognoza trzydniowa

29.12.2026, staging, PL/EN.

- Pod aktualną pogodą trzy kompaktowe kafle na kolejne pełne dni (od jutra), daty według `Asia/Tbilisi`. Te same fotorealistyczne ilustracje AI, bez dodatkowych animacji i bez powiększania liczby zapytań do dostawcy.
- Z tej samej odpowiedzi Locationforecast compact obliczamy zakres dostępnych temperatur punktowych dla lokalnej doby, a nie dokładne ekstrema; godziny dostępne w modelu mogą mieć krok jeden lub sześć godzin. Próbki wymagają pokrycia dnia i nie mogą mieć przerw dłuższych niż sześć godzin. Braki są jawnie oznaczane. Dobór warunków z okresów 06:00–22:00: jeżeli występuje burza lub opad, pokazujemy możliwość tego zjawiska; inaczej przeważający symbol ważony czasem. Źródło: https://docs.api.met.no/doc/locationforecast/datamodel (29.12.2026).
- Serwer przekazuje cztery kolejne daty, interfejs pokazuje tylko trzy po aktualnej dacie lokalnej. Zapobiega to pokazaniu dzisiejszego dnia jako „jutro” przy przejściu północy przed odświeżeniem.
- Zachowane źródło, odświeżanie co 15 minut, mechanizm niedostępności i pauza animacji aktualnej pogody. Bez zmian produkcji, rezerwacji i ubezpieczeń.
