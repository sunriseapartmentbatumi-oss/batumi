# Audyt strony oczami gościa — 29.12.2026

**Zakres:** publiczne ścieżki PL/EN na test.sunriseapartmentbatumi.pl, stan wyjściowy staging `0e9c3701ed97fd9aa338093b4728441595841d9f` (PR #107). Audyt UX oraz powiązanego kodu; bez zmian produkcji, danych rezerwacji i bez kontaktowania się z gośćmi. Nie jest to pełny audyt bezpieczeństwa, dostępności WCAG ani prawny.

## Cztery perspektywy

| Gość | Co działa i pomaga | Trudność / podjęte działanie |
| --- | --- | --- |
| Turysta | Zdjęcia, atrakcje, pogoda i lokalny czas, loty i transfery, duża mapa, widoczne CTA | Brak jednoznacznego cennika i warunków płatności. FAQ wyjaśnia uzgodnienie ceny i brak płatności online. Ilustracje przyszłości i retusz zdjęć oznaczone także w miejscu oglądania. |
| Biznesmen / osoba pracująca zdalnie | Wi-Fi, pralka, klimatyzacja, recepcja 24 h, przechowalnia bagażu, kontakt | Brak potwierdzonej prędkości internetu, gwarantowanego miejsca do pracy i zasad wystawiania dokumentu rozliczeniowego. FAQ zachęca do uzgodnienia z gospodarzem; nie obiecuje niezweryfikowanych usług. |
| Rodzina | Jasny limit gości, łóżko i sofa, wyposażenie, zasady dotyczące zwierząt, atrakcje rodzinne i przykład ubezpieczenia | Test 2+2: licznik blokuje dodanie kolejnego gościa. Nowe FAQ o łóżeczku / krzesełku; dostępność i ewentualna cena do potwierdzenia. Cena i reguły rezerwacji wymagają domknięcia. |
| Globetrotter | PL/EN, dni tygodnia PL/RU/EN/TR, mapa, rozkład lotów (orientacyjny), opcje Kutaisi/Stambuł, kontakt | Zmiana PL→EN gubiła zakres dat i bieżącą sekcję. Naprawa: zachowanie kotwicy i poprawnych dat z URL, bez kopiowania danych osobowych. Osobny link do mapy przy adresie i informacja o braku panoramy recepcji. |

## Weryfikacja na działającym stagingu przed poprawkami

- Odczyt wszystkich głównych sekcji PL i treści EN; aktywna nawigacja, pogoda, zegar, galeria, zdjęcia, zasady, dojazd, atrakcje, ubezpieczenia, odnośniki kontaktowe.
- Wybrano 04–10.01.2027 w kalendarzu; formularz otworzył się z datami i liczbą 6 nocy. Sama selekcja niczego nie zablokowała. Formularza nie wysłano.
- Zweryfikowano limit 2 dorosłych + 2 dzieci w formularzu; oba przyciski dodawania gości stały się nieaktywne.
- Przełączenie języka z formularza PL na EN zgubiło zakres dat. Regulamin EN otwiera się, ale ma oznaczenie wersji roboczej i pola do potwierdzenia.
- Galeria EN: strzałka przestawia duży kadr i aktywną miniaturę na zdjęcie 2/18. Okolica EN: mapa hotelu ładuje się automatycznie, lecz ramka Google ma polskie etykiety. Street View przy wejściu niezweryfikowane.
- Kontakt EN: widoczne odnośniki do e-maila, WhatsApp i Facebooka oraz formularza zapytania. Nie wysłano wiadomości.
- Kalendarz EN: przejście od XII 2026 przez miesiące do VI 2027. Dni 1, 15, 30 czerwca i pozostałe daty w tym miesiącu jako wolne; niezgodność z odnotowanym okresem właścicielskim 25.10–05.05. Wymaga potwierdzenia ustawień administracyjnych oraz końca sezonu (dzień wyjazdu czy ostatnia noc).

## Poprawki do staging (D130)

- Wspólny parser zakresów i rygorystyczna data ISO: brak danych / uszkodzone dane nie są traktowane jako pusty kalendarz. Formularz pokazuje komunikat i kontakt zamiast umożliwiać wysłanie przy błędzie; akcja serwerowa również zatrzymuje zapis. Chronologiczna walidacja nadal wymaga potwierdzenia w RPC, bez zmian ograniczeń DB.
- Przedziały porównywane bez iterowania po każdej nocy. Wyjazd na granicy zajętej nocy lub sezonu dozwolony, ale nie rozpoczęcie pobytu na końcu sezonu; etykieta dostępności dla czytników ekranu wyjaśnia ten wyjątek.
- Przełącznik języka zachowuje sekcję i poprawne daty; daty zmienione w formularzu są zapisywane w URL. Inne niezapisane pola formularza (w tym dane osobowe i liczba gości) nie są przenoszone.
- Stara lista blokad na stagingu pomija minione zakresy. Wyświetla się komunikat, gdy poprzednio wybrane daty nie są dostępne. Ostrzeżenie przy braku ustawionego sezonu, bez modyfikacji reguł biznesowych.
- Uzupełnienie FAQ PL/EN (koszt/płatność, potrzeby pracy zdalnej, dzieci, wstępnej blokady terminu, sprawdzanie statusu). Stopka: status rezerwacji i kontakt. Informacja o cenie w języku gościa zamiast technicznego placeholdera.
- W nagłówku jawnie oznaczono artystyczną wizję przyszłości Batumi i inne ilustracje AI; zachowano slajdy, dźwięk i układ. Doprecyzowano opis spaceru fotograficznego.
- Mapa: odnośnik do tego samego hotelu w Google Maps zawsze widoczny, adres z krajem, próba dostosowania języka ramki do PL/EN, uczciwa informacja o braku Street View. Mapa nadal wczytuje się bez kliknięcia i pozostaje w ramie.
- Testy regresji dla parsowania zakresów, nieistniejącej daty, awarii RPC oraz zmiany języka; istniejące testy blokady 48 h, statusów, sezonu i limitu gości zachowane.

## Priorytety przed produkcją

| Priorytet | Zadanie / decyzja | Właściciel |
| --- | --- | --- |
| P0 | Ustawić i sprawdzić w konfiguracji `properties` powtarzalny okres 25.10–05.05, zgodnie z ostatecznym potwierdzeniem dnia wyjazdu. Test granic i sezonu letniego. Czerwiec nadal może wyglądać na wolny przed ustawieniem sezonu; ostrzeżenie nie zastępuje konfiguracji. | Robert + Konrad |
| P0 | Zatwierdzić i zapisać cennik, walutę, zaliczki, terminy dopłaty, anulowanie, zwroty, opłaty. Nie publikować roboczych stawek ani nie uruchamiać płatności; D008/D012/D013/D046/D047. | Robert |
| P0 | Ukończyć regulamin, politykę prywatności i retencję danych, bezpieczny sposób przekazania dokumentu gościa; sprawdzić wymogi związane z automatycznym osadzeniem mapy i afiliacją. D049/D053/D111/D115/D128. | Robert + Konrad |
| P0 | Próbne zgłoszenie 04–10.01.2027 na stagingu za osobną zgodą: zapis, pomarańczowy status, odrzucenie kolizji, potwierdzenie i kolor zajętego terminu, anulowanie/wygaśnięcie, e-mail/SMS; testowe dane i sprzątnięcie po teście. Na dziś testowano tylko wybór dat i formularz, nie zapis ani powiadomienia na żywo. | Robert + Jim |
| P1 | Sprawdzić rzeczywistą prędkość Wi-Fi, warunki do pracy i dokumenty rozliczeniowe; łóżeczko/krzesełko, ewentualne opłaty. | Robert |
| P1 | Zweryfikować aktualność cen/polis i uprawnienia do materiałów ubezpieczycieli przed publikacją; rozliczenia bezgotówkowe z konkretnymi placówkami niepotwierdzone. Nie zmieniano danych ubezpieczeniowych w tym audycie. | Robert |
| P1 | Przegląd na iPhonie i MacBooku/Safari (aktualny test przeglądarkowy: Chrome desktop), klawiatura/czytniki, wydajność i połączenie mobilne. | Robert + Jim |
| P2 | Ustalić rzeczywiste czasy spaceru i warunki dojścia, zweryfikować panoramę wejścia lub uzyskać własne zdjęcie; aktualizować rozkłady lotów oraz przewodnik. | Robert |

## Wdrożenie

Zmiany wyłącznie w PR do staging, zgodnie z D033/D075 i CI. Kontrole lint/typecheck/test/build wykonywane przez CI; status dostępny w PR. Brak zmian DB, migracji, produkcji i ustawień płatności. Po wdrożeniu sprawdzić przełączenie języka i linki. Raport nie jest certyfikacją gotowości do publikacji.

## Weryfikacja wdrożenia D130 / uzupełnienie D131

- PR #108 scalony automatycznie do staging (SHA `ca507168aa0e3eee42dca06ffb84422adf6c446c`). Lint, TypeScript, 170 testów w 30 plikach oraz build: sukces. Vercel Preview: sukces.
- Na wdrożonej stronie PL→EN: zakres 4–10 stycznia (6 nocy) nadal wybrany; zmiana dat w formularzu EN na 5–9 stycznia (4 noce) aktualizuje link językowy. Ostrzeżenie o sezonie jest widoczne w obu wersjach. Nowe FAQ, link mapy i statusu są widoczne. Żadnego zapisu rezerwacji.
- Zachowanie kotwicy #atrakcje w URL działało. Przy pierwszym przejściu EN→PL po dynamicznym załadowaniu kalendarza początek właściwej sekcji znalazł się jednak około 1 708 px poniżej górnej krawędzi okna. D131 dodaje ograniczone do 6 sekund wyrównanie kotwicy przy zmianach rozmiaru głównej treści, przerywane natychmiast po kontakcie użytkownika z interfejsem. To korekta po załadowaniu, nie stałe automatyczne przewijanie.
