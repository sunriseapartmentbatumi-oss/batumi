# Czas i pogoda w Batumi

Widżety pod nagłówkiem strony głównej PL/EN nie zasłaniają zdjęć. Zegar aktualizuje się co sekundę według strefy Asia/Tbilisi (UTC+4), bazując na zegarze urządzenia. Data obejmuje dzień tygodnia i rok.

Pogoda: MET Norway Locationforecast 2.0, stałe współrzędne budynku 41.6209, 41.5921. Dane pobierane przez /api/weather po stronie serwera, bez geolokalizacji użytkownika, kluczy i nowych zależności. User-Agent zawiera publiczny adres repozytorium. Walidacja zod, timeout 8 sekund, cache 15 minut, odświeżanie klienta co 15 minut. Temperatura, wiatr w km/h i opis warunków z najbliższego czasowo punktu prognozy. Dane starsze niż doba (wydanie modelu) lub 2 godziny (punkt prognozy) odrzucane. Źródło i godzina danych widoczne w UI. To prognoza modelowa na bieżącą godzinę, nie pomiar stacji na żywo. Błędy pokazują komunikat; stare dane nie są przedstawiane jako aktualne.

Atrybucja: MET Norway, dane CC BY 4.0. Dokumentacja i warunki: https://api.met.no/doc/ForecastJSON oraz https://api.met.no/doc/FAQ . Publiczne API dopuszcza zastosowania komercyjne; należy zachować cache, identyfikację aplikacji i atrybucję. Przed produkcją Konrad powinien zapoznać się z bieżącymi warunkami dostawcy. Bez płatnej subskrypcji i bez wdrożenia produkcyjnego.

Widżet pogody korzysta z kroju Manrope. Warunki z modelu sterują ilustracjami słońca, księżyca, chmur, mgły, deszczu, śniegu i błyskawic. Fale symbolizują prognozowany wiatr od 8 w skali Beauforta. Na ciemnych tłach tekst ma kolor biały. Animacja zatrzymuje się poza widokiem, a użytkownik może ją wstrzymać lub włączyć zgodnie z preferencją ograniczenia ruchu. [Kody MET Norway](https://api.met.no/weatherapi/locationforecast/2.0/documentation) · [Skala Beauforta](https://www.weather.gov/crp/BeaufortScale)

Między zegarem a pogodą jest glob o średnicy około 189 px. Wykonuje obrót co 5 minut i otwiera istniejący spacer fotograficzny w oknie dialogowym. Na ilustracji obszary dnia i nocy są rozdzielone stałym światłem sceny. Animacja startuje w widocznym obszarze strony i ma przycisk pauzy. Przy włączonym systemowym ograniczeniu ruchu pokazuje nieruchomy glob z możliwością uruchomienia animacji.

Atrybucja tekstur WebP dla NASA Goddard Space Flight Center / Earth Observatory. [Blue Marble (2002), powierzchnia i chmury](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) · [Black Marble (2016), nocne światła](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/)
