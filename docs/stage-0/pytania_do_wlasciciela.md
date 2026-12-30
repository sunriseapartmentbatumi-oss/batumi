# Pytania Etapu 0 – Robert (obiekt i rezerwacje) oraz Konrad (technika)

Priorytety: **BLOKUJE** – bez odpowiedzi nie ma ostatecznych twierdzeń/publikacji; **WAŻNE** – wpływa na jakość lub kolejny etap; **OPCJONALNE**. Odpowiedzi Roberta wpisz do `rejestr_faktow.csv` (status `potwierdzone`, źródło, data) i, jeśli to decyzja, do `../DECISIONS.md`.

Podział (D056): **Część A – Robert** (właściciel obiektu: oferta, ceny, zasady, kanał sprzedaży, kontakt, prawo, zdjęcia, opinie, lokalne wskazówki, źródła kalendarza). **Część B – Konrad** (konfiguracja techniczna). Stack Next.js/Vercel/Supabase potwierdzony przez Konrada 2026-11-24 (D027) – pytanie zamknięte.

# Część A – pytania do Roberta

## BLOKUJE
1. Nazwa handlowa i podmiot prawny prowadzący wynajem (D047, F001–F002).
2. Dokładny adres/pinezka apartamentu; piętro, dostęp (F003–F004).
3. Widok z okien oraz rzeczywista odległość/trasa do morza i plaży – nic nie zakładamy (D031, F005–F008).
4. Układ, łóżka i wyposażenie (F038, F012).
5. Zasady odbioru kluczy (F018).
6. Ceny (waluta: USD, D140) i okresy; opłaty dodatkowe; podatki lokalne (D008, D015, D016, D018, D047).
7. Preferowany kanał sprzedaży: bezpośrednia rezerwacja online, formularz, WhatsApp, telefon, zewnętrzny silnik; jak dziś przyjmujesz rezerwacje (D037).
8. Dane kontaktowe do publikacji: telefon, WhatsApp, e-mail, godziny odpowiedzi.
9. Jurysdykcja regulaminu i polityki prywatności (PL/GE/UE) oraz kto jest administratorem danych (D049).
10. Zdjęcia: materiały i prawa do ich publikacji (D052).

## WAŻNE
11. Źródło prawdy kalendarza i istniejące rezerwacje (Airbnb/Booking/własne); czy podawać dostępność online (D032, D051).
12. Zasady anulacji/zwrotów, zaliczka vs pełna płatność, minimum stay (D012–D014).
13. Zwierzęta, dzieci, udogodnienia dla rodzin (D021).
14. Transfer, parking, internet, sprzątanie, język obsługi (F013–F022).
15. Istniejące opinie gości i zgoda na ich użycie; brak fikcyjnych opinii.
16. Doświadczenia lokalne do przewodnika (miejsca, które polecasz) – do zweryfikowania w źródłach.
17. Retencja danych gości i zapytań (D022, D053) – decyzja biznesowa; technikę wdroży Konrad.
18. Konto firmowe/rozliczenia płatności (waluta USD, D140; do sprawdzenia u operatora) dla obiektu w Gruzji – informacje o podmiocie (D048, wspólnie z Konradem, patrz B2).

## OPCJONALNE
19. Inne wersje językowe (D045).
20. Waluty informacyjne oprócz USD (D046, D140).
21. Materiały marki (logo, kolory, ton komunikacji).
22. Preferowany język i długość raportów PDF.

## DOMENA (WAŻNE)
23. Domena własna dla strony i maili rezerwacyjnych (Resend – darmowy plan obsługuje do 3 domen; wymaga rekordów SPF/DKIM; bez własnej domeny Resend wysyła tylko na adres konta). Wybierz: rozszerzenie (.eu / .pl / .ge / .com / inna), proponowaną nazwę, kto jest właścicielem rejestracji i płatnikiem (D034: agenci niczego nie kupują) oraz kto ma dostęp do DNS (D050, B1).

Orientacyjne ceny roczne **odnowienia** (źródła: oferty rejestratorów, październik–listopad 2026; **[DO POTWIERDZENIA]** u wybranego rejestratora przed zakupem):

| Domena | Orientacyjna cena roczna | Uwagi |
|---|---|---|
| .eu | ok. 5–10 € (Porkbun ok. 5,3 €; OVHcloud ok. 10,3 € z VAT, ok. 41 zł netto) | wymaga rezydencji/obywatelstwa UE/EOG; promocje pierwszego roku mylące (np. Gandi 3,99 €, potem 30 €) |
| .com | od ok. 10,9 $ (Spaceship, najtańsze odnowienie) do ok. 58 zł netto (OVHcloud) | najbardziej uniwersalna |
| .pl | od 58,99 zł netto (OVHcloud) do 240 zł netto (nazwa.pl); home.pl ok. 221 zł brutto | pierwszy rok często promocyjnie 0–20 zł – patrz cena odnowienia |
| .ge | ok. 30 ₾ (CleanNet); Netim 28,5 $ | dostępna dla nierezydentów od 2018; wymagany paszport/nr rejestracyjny |
| .com.ge | ok. 12 ₾ | jw. |

Uwagi: porównuj cenę odnowienia, nie pierwszego roku. Wybór domeny wpływa na wysyłkę maili do gości (Resend, D077).

## MATERIAŁY (WAŻNE)
24. Więcej zdjęć apartamentu, najlepiej w wysokiej rozdzielczości (oryginały z telefonu/aparatu, nie z Facebooka; w tym balkon i widok z okna). Następnie Robert i Konrad wspólnie wybiorą najlepsze do galerii (D052; przed wysłaniem sprawdź, że nie widać twarzy, dokumentów ani danych osobowych, także w odbiciach).
25. Oryginalny plik wideo (mp4), z którego powstała rolka na Facebooku – nie wersja pobrana z Facebooka. Posłuży do klipów w „spacerze po pokojach”.
26. Metraż do publikacji potwierdził Robert 5 grudnia 2026 r. Szczegóły w pytaniu 32 i rejestrze faktów (F010).
27. Podać adres profilu strony na Instagramie (po podaniu wpisać w `contact.instagram` w `src/lib/site.ts` – link pojawi się na stronie /kontakt). [DO POTWIERDZENIA]
28. Potwierdzić, czy e-mail sunriseapartmentbatumi@gmail.com i profil na Facebooku mają być publiczne na stronie (/kontakt). [DO POTWIERDZENIA]
29. Potwierdzić, że numer WhatsApp +48 531 321 921 ma być publiczny na stronie (/kontakt) i czy to numer Roberta. Pozostałych numerów (SMS/alerty) i danych bankowych nie publikujemy. [DO POTWIERDZENIA]
30. Smart TV 46" – nowy szczegół z opisu oferty, nie ma go w dotychczasowych ustaleniach; potwierdzić. [DO POTWIERDZENIA]
31. Kontakt do kierowcy (Nadar): zostajemy przy przekazaniu po potwierdzonej i opłaconej rezerwacji (rekomendacja), czy publiczna oferta ma zawierać numer? Numer nie jest w repo.

## Zamknięte
- Limit gości i standardowe godziny pobytu (D108, F011 i F017) potwierdził Robert 2 grudnia 2026 r.
- ~~Potwierdzenie stacku Next.js/Vercel/Supabase~~ – potwierdził Konrad, 2026-11-24 (D027).
- ~~Tryb publikacji~~ – publikację robi Robert lub Konrad, potwierdzenie promptem, merge PR do `main` (D033, D068).

# Część B – pytania/zadania techniczne Konrada

## BLOKUJE (przed Etapem 4)
B1. Domena: posiadana czy do zakupu, rejestrator, DNS; zakup tylko po jawnym potwierdzeniu (D034, D050).
B2. Operator płatności: Stripe vs Przelewy24 – kwestie techniczne (waluta USD wg D140 dla obiektu w Gruzji – do sprawdzenia u operatora, wymagania konta, webhooki) – przed Fazą C (D011, D048).
B3. Wdrożenie: jeden projekt Vercel: `main` = Production, `staging` = Preview z domeną `test-sunrise-batumi.vercel.app`, ochrona `main` (D068).

## WAŻNE
B4. Dostęp do Search Console i GA4 (właściciel konta, weryfikacja domeny) – konfiguracja po publikacji (D043).
B5. Hosting i konta usług: Vercel, Supabase (Preview vs Production), Resend; sekrety poza repozytorium (D050, D057).
B6. Prosty runbook dla Roberta: uruchomienie, edycja treści, podgląd, rollback (D059).
B7. Ochrona antyspamowa formularza i monitoring (REQUIREMENTS §18, §21).
B8. Dostęp do narzędzi SEO (wolumeny, trudność) lub decyzja, że metryki pozostają „do weryfikacji” (SEO-CONTENT §5).

## DO DECYZJI ROBERTA

32. **Zamknięte. Metraż do publikacji.** Robert potwierdził w rozmowie z 5 grudnia 2026 r. **około 41 m² powierzchni wewnętrznej i balkon około 6 m²**. Obie powierzchnie podajemy jako przybliżone. Wartości zapisano w rejestrze faktów (F010) i w `src/lib/site.ts` dla treści PL/EN.

33. **DO DECYZJI ROBERTA – domena .com.** Domena docelowa to `sunriseapartmentbatumi.pl` (decyzja Konrada). Czy kupować także `.com`? ☐ nie ☐ tak – przekierowanie `.com` → `.pl` ☐ tak – domena kanoniczna `.com`, `.pl` przekierowuje. Musi być jedna domena kanoniczna (canonical/sitemap/hreflang), pozostałe tylko przekierowują 301, żeby nie dublować SEO; zakup tylko po jawnej zgodzie (D034). Decyzja: ____ (data: ____ ). Bez nowego numeru D; w kodzie `.com` nie występuje.

### Płatności (research: `docs/PAYMENTS-RESEARCH.md`, stan 2026-12-03)

34. **DO DECYZJI ROBERTA – czy w ogóle rozważamy wariant A płatności** (przelew IBAN/SWIFT, ręczne potwierdzenie)? Wymaga umowy i regulaminu pobytu oraz ręcznej wysyłki, a w panelu admina akcji „potwierdź przelew” i „wyślij umowę i regulamin” (`docs/PAYMENTS-RESEARCH.md` §3). ☐ tak ☐ nie ☐ tylko na początek. Decyzja: ____
35. Gdzie mieszkasz i płacisz podatki oraz jaka jest forma prawna wynajmu (osoba fizyczna / działalność w Gruzji / PL / inna)? Od tego zależy dostępność bramek (`PAYMENTS-RESEARCH.md` §2).
36. Jakie konta do wpłat masz lub możesz mieć (TBC, Bank of Georgia, Wise, inne) i w jakich walutach?
37. Waluta płatności gościa: USD (D140); do rozstrzygnięcia: kto ponosi koszt przewalutowania?
38. Polityka anulacji i los zaliczki: kiedy zaliczka przepada, kiedy jest zwracana (powiązane z D013; terminy: docs/KOMUNIKACJA-Z-GOSCIEM.md §1)?
39. Czy zasady zaliczki i dopłaty (docs/KOMUNIKACJA-Z-GOSCIEM.md §1) dotyczą też rezerwacji last-minute? Jak wtedy płatność?
40. Czy apartament jest/będzie też na Booking/Airbnb (synchronizacja iCal, pytanie 11)? Wpływa na blokady i podwójne rezerwacje.
41. **Zamknięte 5 grudnia 2026 r.** Robert potwierdza termin w panelu. Nowe zapytanie blokuje termin (czas: docs/KOMUNIKACJA-Z-GOSCIEM.md §1). Robert otrzymuje alert e-mail i SMS. Po zatwierdzeniu gość otrzymuje potwierdzenie z terminem oraz kontaktem e-mail, telefonicznym i WhatsApp. Niepotwierdzona blokada wygasa. [D109](../DECISIONS.md)
42. Kaucja i opłaty dodatkowe (sprzątanie, media, podatek turystyczny) – czy będą i w jakiej wysokości? (nie aktywujemy bez Twojej decyzji)
43. Zasady banku dla kart zagranicznych: czy Twój bank/bramka przyjmuje karty spoza Gruzji i jakie są prowizje? (do sprawdzenia w banku/u dostawcy)
44. Czy dopuszczasz podmiot w UE (np. do Stripe – wariant C) lub konto firmowe w Gruzji (wariant B)? Kto je założy i ponosi koszty (D034: nic nie zakładamy bez zgody)?
45. Czy rozbudowujemy Przewodnik o kolejne rekomendacje? Jakie (wycieczki z kierowcą, wyjazd do Turcji, inne) i kto dostarcza szczegóły (nazwy, ceny, godziny) oraz zdjęcia? Do czasu odpowiedzi na stronie jest zapowiedź „wkrótce". Odpowiedź: …
46. Czy podawać numer WhatsApp bezpośrednio na stronie (PL/EN), czy dopiero w mailu potwierdzającym rezerwację? Stan dziś: numer jest publicznie na stronie Kontakt (`contact-view.tsx`, dane w `src/lib/site.ts`) jako link wa.me; w dokumentach go nie powielamy. Plusy publikacji: łatwy kontakt, wyższa konwersja zapytań. Minusy: spam i boty, prywatność (czy to numer prywatny, czy dedykowany do wynajmu), RODO i zasada, by nie publikować numerów prywatnych bez zgody właściciela. Opcje: (a) zostaje na stronie; (b) osobny numer/konto WhatsApp Business do wynajmu; (c) tylko formularz i mail, numer po potwierdzeniu rezerwacji. Odpowiedź: …

47. Zatwierdzenie draftów regulaminu i polityki prywatności (popup w formularzu rezerwacji; źródło treści: `src/content/legal.ts`, wersja zgód `draft-2026-12-29`; **od 30.12 zastąpione pytaniem 51 – placeholdery zamienione na zasady domyślne**). **PROJEKT – to nie jest porada prawna; wymaga weryfikacji prawnika i Twojej akceptacji.** Prosimy o: (a) akceptację lub poprawki treści poniżej, (b) dane administratora/wynajmującego (pola `[DO UZUPEŁNIENIA]`), (c) decyzje oznaczone `[DO POTWIERDZENIA]` (cena, zaliczka, anulacje, godziny, kaucja, okres przechowywania danych, cookies). Odpowiedź: …
48. **Konto SMS do alertów o rezerwacjach (zadanie dla Roberta).** Prosimy o: (a) założenie konta w usłudze wysyłki SMS – domyślnie Twilio (z niego korzysta obecny kod, SETUP §6e); alternatywa, np. SMSAPI, jest możliwa, ale wtedy Konrad zleca przepięcie kodu; (b) doładowanie konta (orientacyjnie ok. 20 USD; płaci się za każdy wysłany SMS, bez abonamentu; ewentualny numer nadawcy to orientacyjnie ok. 1–2 USD miesięcznie – **kwoty do potwierdzenia w cenniku Twilio**); (c) podanie numeru telefonu, na który mają przychodzić alerty o rezerwacjach (numer przekaż Konradowi prywatnie, nie wpisujemy go do dokumentów ani repozytorium). **Nie wysyłaj nikomu publicznie Auth Tokena** (ani w czacie grupowym, mailu otwartym, ani w repozytorium) – Konrad podepnie dane (Account SID, Auth Token, nadawca/Messaging Service) w Vercel (Preview i Production) według `docs/SETUP.md` §6e/§6d. Wymogi dla nadawcy SMS w Polsce (rejestracja, alfanumeryczny nadawca, numer lokalny): **do sprawdzenia w Twilio**. D034: bez Twojej zgody nic nie zakładamy ani nie doładowujemy. Odpowiedź: …
49. **Model cenowy: stała cena czy ceny zmienne?** Decyduje Robert; poniżej opcje bez rekomendacji. Kontekst: z rozmowy 1.12 znamy „50 USD/noc, tylko okres 29.11.2026–5.05.2027” oraz sezon 25.10–5.05 (to informacje z rozmowy, nie decyzje; status bez zmian – D012–D014 Open). W kodzie cena jest dziś `[DO POTWIERDZENIA]`, więc od niej zależą kwoty rezerwacji, zaliczki i „Pozostało” w płatnościach. **Aktualizacja 29.12.2026 (D132):** Robert zatwierdził ofertę 50 USD za dobę za cały apartament do 25.04.2027, minimum 2 noclegi i kalendarz całoroczny. Pozostałe ceny i sezon do ustalenia do 31.03.2027; rozliczeń i płatności nie zmieniono. **Waluta (30.12.2026, D140):** rozliczenia w USD – zamknięta; pozostają opłaty, zaliczka i model cenowy.
  **Ustalenie robocze (Konrad, 30.12):** na start produkcji obowiązuje tylko oferta promocyjna 50 USD/noc (do 25.04.2027, D132); cennik 2027 dojdzie później i nie blokuje startu produkcji. Pytanie pozostaje otwarte jako „cennik 2027 – później”; regulamin nie wpisuje innych cen.
  - **A. Jedna stała cena przez cały rok.** Plus: najprostsze, jasne dla gości, najmniej pracy w kodzie. Minus: może nie odzwierciedlać popytu (sezon/święta), wyższy lub niższy przychód niż mógłby być.
  - **B. Dwa–trzy sezony (np. wysoki/niski) z jedną ceną na sezon.** Plus: kompromis, przewidywalne, umiarkowany nakład (tabela sezonów, D046/D048). Minus: trzeba ustalić granice sezonów i pilnować ich co rok.
  - **C. Ceny w pełni zmienne:** sezony plus święta i Sylwester, weekendy, rabaty za dłuższy pobyt, last minute (D014 Open). Plus: największy potencjał przychodu. Minus: największy nakład w kodzie i w obsłudze, trudniejsze do wytłumaczenia gościom, więcej reguł do testowania.
  Pytania szczegółowe: (a) waluta cen: zamknięta – USD (D140); (b) cena za apartament czy za osobę; (c) opłata za dodatkowych gości (po przekroczeniu jakiej liczby); (d) sprzątanie i inne opłaty (powiązane z pytaniem 42); (e) minimalna liczba nocy – jedna dla całego roku czy per sezon; (f) czy 50 USD/noc dotyczy wyłącznie okresu 29.11.2026–5.05.2027, a co po nim. Odpowiedź: …

50. **Dodatkowe języki (UK, KA, ES, TR, AR, HE, DE) – priorytety i jakość tłumaczeń.** Dziś pełne wersje mają tylko PL/EN/RU. Pozostałe siedem to „wersja podstawowa”: tłumaczone są głównie nagłówki, hero i wybrane teksty (ok. 100 z 128 pól treści i ok. 92 z 171 pól interfejsu zostaje po angielsku), w tym formularz rezerwacji, FAQ, regulamin i komunikaty. Gość może przełączyć język, ale większość tekstu zobaczy po angielsku. **Propozycja (do zatwierdzenia, nie decyzja):** na start produkcji zostawić te siedem języków jako noindex, poza sitemap i hreflang, aby Google nie indeksował niepełnych tłumaczeń. Pytania do Roberta: (a) które języki są dla Ciebie priorytetem (np. DE, UK) i czy je dopracować – pełne tłumaczenia wraz z formularzem, regulaminem i mailami – a dopiero potem włączyć indeksowanie; (b) kto weryfikuje jakość tłumaczeń (native speaker, znajomy, usługa płatna); (c) czy któryś z języków można w ogóle ukryć z przełącznika do czasu dopracowania. Bez nowej decyzji D – czeka na Roberta.


51. **Regulamin i polityka prywatności – zatwierdzenie zasad domyślnych (BLOKER produkcji, konsultacja z prawnikiem).** Tekst na stronie (okno w formularzu) ma dziś brzmienie gotowego dokumentu, ale to **wersja robocza do Twojej akceptacji i weryfikacji prawnika** (wersja zgód `draft-2026-12-30.2`; nie jest poradą prawną). Zamiast placeholderów wpisano zasady domyślne – prosimy o akceptację lub zmianę każdej: (1) zaliczka i termin dopłaty – wartości w docs/KOMUNIKACJA-Z-GOSCIEM.md §1 (propozycja, D012 Open); (2) anulowanie i zwrot zaliczki wg KOMUNIKACJA §1; wyjątki indywidualnie (propozycja, D013 Open); (3) zameldowanie od 14:00, wymeldowanie do 11:00, limit gości 3 dorosłych albo 2+2 dzieci (D108); (4) blokada terminu (czas: KOMUNIKACJA §1), ręczne potwierdzenie (D109); (5) odpowiedzialność, prawo właściwe (prawo miejsca świadczenia usługi, Gruzja; nie pozbawia konsumentów z UE bezwzględnie obowiązujących praw), polubowne rozwiązywanie sporów; (6) retencja danych – „okres niezbędny” bez konkretnej liczby lat; (7) transfer poza EOG – zabezpieczenia wg RODO (standardowe klauzule); (8) cookies – brak analityki i reklam, możliwe cookies osadzonej mapy Google; (9) zwierzęta, kaucja i wyposażenie dodatkowe – „potwierdzane indywidualnie”. **Brakujące dane administratora, których nie wolno zgadywać:** imię i nazwisko lub nazwa wynajmującego, adres, NIP/numer rejestrowy (jeśli dotyczy), e-mail i kontakt w sprawach danych osobowych – w tekście zostały jako `[UZUPEŁNIĆ: dane administratora]`. Prosimy też o decyzję, czy przed uruchomieniem produkcji zlecamy konsultację prawną. Odpowiedź: …

Pełna treść (PL i EN; wersja robocza do zatwierdzenia):

#### Regulamin [PL]

**1. Postanowienia ogólne**

Serwis dotyczy krótkoterminowego wynajmu jednego apartamentu w Batumi (Gruzja): ok. 41 m² + 6 m² (wnętrze + balkon).

Wynajmujący: [UZUPEŁNIĆ: dane administratora] (imię i nazwisko lub nazwa, adres, dane kontaktowe).

**2. Zapytanie o rezerwację i blokada terminu**

Wysłanie formularza jest zapytaniem o rezerwację, a nie potwierdzoną rezerwacją. Wynajmujący potwierdza dostępność i warunki ręcznie.

Po wysłaniu formularza termin jest tymczasowo blokowany na 48 godzin. Jeśli w tym czasie zapytanie nie zostanie potwierdzone, blokada wygasa.

**3. Ceny i płatności**

50 USD za dobę za cały apartament, przy pobycie z wyjazdem najpóźniej 25 kwietnia 2027. Minimum 2 noclegi.

Cena pobytu w pozostałych terminach oraz ewentualne opłaty dodatkowe są podawane w potwierdzeniu rezerwacji, przed jej opłaceniem.

Zasady domyślne: po potwierdzeniu rezerwacji wpłacana jest zaliczka w wysokości 30% ceny pobytu w ciągu 3 dni, a pozostała kwota najpóźniej 14 dni przed przyjazdem. Sposób płatności i walutę wynajmujący wskazuje w potwierdzeniu. Płatność online przez stronę nie jest obecnie dostępna.

**4. Anulowanie rezerwacji**

Zasady domyślne: anulowanie co najmniej 14 dni przed przyjazdem – zaliczka podlega zwrotowi. W przypadku późniejszego anulowania zaliczka może nie zostać zwrócona. Wynajmujący może uwzględnić okoliczności szczególne indywidualnie.

Rezerwację można anulować, kontaktując się z wynajmującym (dane na stronie Kontakt).

**5. Zasady pobytu**

Apartament może zajmować najwyżej 3 dorosłych albo 2 dorosłych i 2 dzieci.

Zameldowanie standardowo od 14:00, wymeldowanie do 11:00 czasu lokalnego w Batumi; godzinę przyjazdu należy uzgodnić z wynajmującym.

Gość zobowiązuje się korzystać z apartamentu zgodnie z jego przeznaczeniem, dbać o wyposażenie i uwzględniać zasady budynku oraz sąsiadów. Zasady dotyczące zwierząt, kaucji i dodatkowego wyposażenia (np. łóżeczko) są potwierdzane indywidualnie przed przyjazdem.

**6. Odpowiedzialność i prawo właściwe**

Wynajmujący odpowiada za należyte wykonanie usługi najmu w zakresie przewidzianym przepisami. Gość odpowiada za szkody wyrządzone w apartamencie z jego winy.

Do umowy najmu stosuje się w zakresie dopuszczalnym prawo państwa, w którym świadczona jest usługa (Gruzja). Postanowienie to nie pozbawia konsumentów z Unii Europejskiej ochrony wynikającej z bezwzględnie obowiązujących przepisów państwa ich zamieszkania.

Spory strony starają się rozwiązać polubownie; w razie potrzeby rozstrzyga właściwy sąd zgodnie z obowiązującymi przepisami.

**7. Kontakt**

Dane kontaktowe znajdują się na stronie Kontakt.

#### Polityka prywatności [PL]

**1. Administrator danych**

Administrator danych: Robert Ogłaza, Adlia Street, No. 1, Batumi, sunriseapartmentbatumi@gmail.com (Gruzja).

**2. Jakie dane zbieramy**

W formularzu rezerwacji: imię, nazwisko, adres e-mail, numer telefonu, treść wiadomości, wybrane daty pobytu, liczba gości oraz informacja o zaakceptowaniu regulaminu i polityki prywatności (wraz z wersją i czasem zgody).

W formularzu opinii: ocena, treść, wybrany pseudonim (opcjonalny), język i czas zgłoszenia. Opinie oczekują na moderację; publikujemy ocenę, treść, pseudonim i datę publikacji po akceptacji. Nie podawaj nazwisk ani danych kontaktowych. Dla ochrony przed nadużyciami używamy osobnych liczników z technicznym identyfikatorem zmienianym codziennie, bez zapisu surowego IP w bazie opinii; starsze liczniki usuwamy przy kolejnej próbie wysłania.

Podstawowe dane techniczne żądania (np. adres IP) są wykorzystywane wyłącznie do ograniczania nadużyć formularza, np. zbyt wielu zgłoszeń w krótkim czasie.

**3. Cele i podstawy przetwarzania**

Obsługa zapytania o rezerwację i kontakt z gościem (art. 6 ust. 1 lit. b RODO).

Wykonanie obowiązków prawnych, np. rachunkowych (art. 6 ust. 1 lit. c RODO) – jeśli dotyczy.

Przyjmowanie, moderowanie i publikowanie opinii na podstawie potwierdzenia autora w formularzu; wniosek o usunięcie opinii można zgłosić przez dane kontaktowe administratora.

Zabezpieczenie serwisu i dochodzenie roszczeń (art. 6 ust. 1 lit. f RODO).

**4. Odbiorcy danych**

Dane są przetwarzane przez dostawców usług technicznych: Supabase (baza danych), Vercel (hosting), Resend (powiadomienia e-mail) oraz Twilio (powiadomienia SMS dla wynajmującego).

Jeżeli dostawcy przetwarzają dane poza Europejskim Obszarem Gospodarczym, odbywa się to z zastosowaniem zabezpieczeń przewidzianych w RODO, takich jak standardowe klauzule umowne.

**5. Okres przechowywania**

Dane rezerwacji przechowujemy przez okres niezbędny do obsługi rezerwacji, rozliczeń i ewentualnego dochodzenia lub obrony roszczeń, a następnie usuwamy je lub anonimizujemy.
- Opinie oczekujące i odrzucone przechowujemy do 30 dni od zgłoszenia, a opublikowane do 24 miesięcy od dnia publikacji (UTC), chyba że autor wcześniej cofnie zgodę. Aby cofnąć zgodę i poprosić o usunięcie opinii, skontaktuj się z administratorem. Po upływie terminu opinia nie jest publicznie dostępna; dane usuwa codzienny proces retencji.

**6. Prawa osoby, której dane dotyczą**

Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu, a także prawo wniesienia skargi do organu nadzorczego.

Aby skorzystać z tych praw, skontaktuj się z administratorem (dane w pkt 1).

**7. Pliki cookies i analityka**

Serwis nie używa analityki ani cookies reklamowych. Osadzone treści zewnętrzne (np. mapa Google) mogą ustawiać własne pliki cookies zgodnie z zasadami ich dostawców.

#### Terms and conditions [EN]

**1. General**

This website concerns the short-term rental of a single apartment in Batumi (Georgia): about 41 m² + 6 m² (interior + balcony).

Host: [TO BE FILLED IN: controller details] (name, address, contact details).

**2. Booking request and date hold**

Submitting the form is a booking request, not a confirmed booking. The host confirms availability and conditions manually.

After you submit the form, the dates are provisionally held for 48 hours. If the request is not confirmed within that time, the hold expires.

**3. Prices and payments**

50 USD per night for the entire apartment, for stays ending by 25 April 2027. Minimum stay: 2 nights.

The price for other dates and any additional fees are stated in the booking confirmation, before payment.

Default rules: after the booking is confirmed, a deposit of 30% of the stay price is paid within 3 days, and the remainder no later than 14 days before arrival. The host states the payment method and currency in the confirmation. Online payment through the website is not currently available.

**4. Cancellation**

Default rules: if you cancel at least 14 days before arrival, the deposit is refunded. For later cancellations the deposit may not be refunded. The host may consider special circumstances individually.

To cancel, contact the host (details on the Contact page).

**5. Rules of stay**

The apartment may be occupied by at most 3 adults, or 2 adults and 2 children.

Check-in is normally from 14:00 and check-out by 11:00 local time in Batumi; please agree your arrival time with the host.

Guests agree to use the apartment as intended, take care of its equipment and respect the building rules and neighbours. Rules on pets, a security deposit and extra equipment (e.g. a travel cot) are confirmed individually before arrival.

**6. Liability and governing law**

The host is responsible for the proper performance of the rental service to the extent provided by law. The guest is responsible for damage to the apartment caused by their fault.

To the extent permitted, the rental agreement is governed by the law of the country where the service is provided (Georgia). This does not deprive consumers in the European Union of the protection given by mandatory provisions of the law of their country of residence.

The parties will try to resolve disputes amicably; if necessary, the competent court decides in accordance with applicable law.

**7. Contact**

Contact details are on the Contact page.

#### Privacy policy [EN]

**1. Data controller**

Data controller: Robert Ogłaza, Adlia Street, No. 1, Batumi, sunriseapartmentbatumi@gmail.com (Georgia).

**2. Data we collect**

In the booking form: first name, last name, e-mail address, phone number, message, selected stay dates, number of guests, and your acceptance of the terms and privacy policy (with the version and time of consent).

The review form collects a rating, text, chosen nickname (optional), language and submission time. Reviews await moderation; the rating, text, nickname and publication date are made public after approval. Do not include surnames or contact details. Separate abuse-prevention counters use a daily changing technical identifier, without storing raw IP addresses in the review database; older counters are deleted on the next submission attempt.

Basic technical request data (e.g. IP address) is used only to limit abuse of the form, such as too many submissions in a short time.

**3. Purposes and legal bases**

Handling the booking request and contacting the guest (Art. 6(1)(b) GDPR).

Meeting legal obligations, e.g. accounting (Art. 6(1)(c) GDPR) – where applicable.

Receiving, moderating and publishing reviews based on the author’s acknowledgement in the form; a request to remove a review can be made through the controller’s contact details.

Securing the website and establishing or defending claims (Art. 6(1)(f) GDPR).

**4. Recipients**

Data is processed by technical service providers: Supabase (database), Vercel (hosting), Resend (e-mail notifications) and Twilio (SMS notifications to the host).

Where providers process data outside the European Economic Area, this is done with the safeguards provided for in the GDPR, such as standard contractual clauses.

**5. Retention**

We keep booking data for as long as necessary to handle the booking, for accounting and to establish or defend claims, and then delete or anonymise it.
- Pending and rejected reviews are kept for up to 30 days from submission, and published reviews for up to 24 months from the publication date (UTC), unless the author withdraws consent earlier. To withdraw consent and request erasure, contact the controller. After expiry the review is no longer publicly available; a daily retention process deletes the data.

**6. Your rights**

You have the right of access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a supervisory authority.

To exercise these rights, contact the controller (details in section 1).

**7. Cookies and analytics**

The website uses no analytics or advertising cookies. Embedded third-party content (e.g. a Google map) may set its own cookies under its provider's rules.

52. **Przypomnienia przed przyjazdem – zatwierdzenie harmonogramu (robocza D141).** Ustalenie ustne: gość dostaje przypomnienie, a Ty (gospodarz) alert przed przyjazdem (e-mail, opcjonalnie SMS). Liczby dni i sposób zmiany: docs/KOMUNIKACJA-Z-GOSCIEM.md §1 i §3. Mail przypomnienia jest po polsku, angielsku i rosyjsku (wg języka formularza; inne języki → angielski). Prosimy o decyzję: (a) czy terminy z KOMUNIKACJA §1 są ostateczne; (b) czy treść maila dla gościa jest poprawna (dojazd, recepcja, paszport); (c) czego ma dotyczyć alert dla gospodarza (obecnie: nadchodzący przyjazd gościa z numerem rezerwacji, bez danych kontaktowych; wcześniej padło „dokument” – jaki?); (d) czy potrzebne dodatkowe przypomnienia (np. dzień przed przyjazdem).


**Aktualizacja 30.12.2026 (D147):** Robert zatwierdził dane administratora do polityki prywatności i retencję opinii: 30 dni od zgłoszenia dla oczekujących i odrzuconych, 24 miesiące od publikacji dla opublikowanych lub wcześniejsze wycofanie zgody. Pozostałe warunki regulaminu, dane wynajmującego i retencja rezerwacji nadal wymagają odrębnego potwierdzenia.
