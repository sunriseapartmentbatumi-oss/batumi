# Pytania Etapu 0 – Robert (obiekt i rezerwacje) oraz Konrad (technika)

Priorytety: **BLOKUJE** – bez odpowiedzi nie ma ostatecznych twierdzeń/publikacji; **WAŻNE** – wpływa na jakość lub kolejny etap; **OPCJONALNE**. Odpowiedzi Roberta wpisz do `rejestr_faktow.csv` (status `potwierdzone`, źródło, data) i, jeśli to decyzja, do `../DECISIONS.md`.

Podział (D056): **Część A – Robert** (właściciel obiektu: oferta, ceny, zasady, kanał sprzedaży, kontakt, prawo, zdjęcia, opinie, lokalne wskazówki, źródła kalendarza). **Część B – Konrad** (konfiguracja techniczna). Stack Next.js/Vercel/Supabase potwierdzony przez Konrada 2026-11-24 (D027) – pytanie zamknięte.

# Część A – pytania do Roberta

## BLOKUJE
1. Nazwa handlowa i podmiot prawny prowadzący wynajem (D047, F001–F002).
2. Dokładny adres/pinezka apartamentu; piętro, dostęp (F003–F004).
3. Widok z okien oraz rzeczywista odległość/trasa do morza i plaży – nic nie zakładamy (D031, F005–F008).
4. Układ, łóżka i wyposażenie (F010, F012).
5. Zasady odbioru kluczy (F018).
6. Ceny (PLN) i okresy; opłaty dodatkowe; podatki lokalne (D008, D015, D016, D018, D047).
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
18. Konto firmowe/rozliczenia płatności w PLN dla obiektu w Gruzji – informacje o podmiocie (D048, wspólnie z Konradem, patrz B2).

## OPCJONALNE
19. Inne wersje językowe (D045).
20. Waluty informacyjne oprócz PLN (D046).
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
26. Metraż: post na Facebooku podaje 41 m², dotychczasowe ustalenia 42 m² – która wartość jest właściwa? [DO POTWIERDZENIA] (strona używa teraz 42 m²; po odpowiedzi zaktualizować `src/lib/site.ts` i `rejestr_faktow.csv`).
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
B2. Operator płatności: Stripe vs Przelewy24 – kwestie techniczne (waluta PLN dla obiektu w Gruzji, wymagania konta, webhooki) – przed Fazą C (D011, D048).
B3. Wdrożenie: jeden projekt Vercel: `main` = Production, `staging` = Preview z domeną `test-sunrise-batumi.vercel.app`, ochrona `main` (D068).

## WAŻNE
B4. Dostęp do Search Console i GA4 (właściciel konta, weryfikacja domeny) – konfiguracja po publikacji (D043).
B5. Hosting i konta usług: Vercel, Supabase (Preview vs Production), Resend; sekrety poza repozytorium (D050, D057).
B6. Prosty runbook dla Roberta: uruchomienie, edycja treści, podgląd, rollback (D059).
B7. Ochrona antyspamowa formularza i monitoring (REQUIREMENTS §18, §21).
B8. Dostęp do narzędzi SEO (wolumeny, trudność) lub decyzja, że metryki pozostają „do weryfikacji” (SEO-CONTENT §5).

## DO DECYZJI ROBERTA

32. **DO DECYZJI ROBERTA – ostateczny metraż do publikacji** (rozszerza pytanie 26). Rozbieżne źródła: strona/kod `src/lib/site.ts`, `src/lib/content-en.ts`, `src/lib/gallery.ts`, `src/lib/ui-strings.ts` – **42 m²** + balkon ok. 6 m²; post na Facebooku – **41 m²** (pytanie 26); `docs/archive/ROBERT-KONRAD-STATUS-2026-12-02.md` (§3 pkt 1, §7) – Robert podał **40,41 m²** + balkon ok. 6 m²; `docs/stage-0/rejestr_faktow.csv` (F010) – [DO POTWIERDZENIA].
    Wybierz jedną wartość (metraż wewnętrzny, bez balkonu): ☐ 40 · ☐ 40,41 · ☐ 41 · ☐ 42 · ☐ inna: ____ ; balkon ok. 6 m² potwierdzony: ☐ tak ☐ inaczej: ____ . Prosimy o źródło (akt notarialny, umowa, plan lokalu) – bez niego wartość pozostaje [DO POTWIERDZENIA].
    **Decyzja Roberta (wpisać):** ____ m² (data: ____ , źródło: ____ ). Bez nowego numeru D.
    **Po odpowiedzi zaktualizować wszystkie miejsca:** `src/lib/site.ts` (l. 26 opis, l. 31 fakty hero, l. 40 opis szczegółowy); `src/lib/content-en.ts` (l. 11, 16, 25); `src/lib/ui-strings.ts` (l. 57 PL, l. 224 EN – notka do planu); komentarz w `src/lib/gallery.ts` (l. 32); `docs/stage-0/rejestr_faktow.csv` (F010); `docs/archive/ROBERT-KONRAD-STATUS-2026-12-02.md` (migawka – dopisać korektę); dane strukturalne/SEO – w kodzie obecnie brak pola powierzchni, sprawdzić `docs/SEO-CONTENT.md` i metadane po zmianie; na końcu `grep -rnE "4[0-2]([,.]41)? ?m²" src docs`.

33. **DO DECYZJI ROBERTA – domena .com.** Domena docelowa to `sunriseapartmentbatumi.pl` (decyzja Konrada). Czy kupować także `.com`? ☐ nie ☐ tak – przekierowanie `.com` → `.pl` ☐ tak – domena kanoniczna `.com`, `.pl` przekierowuje. Musi być jedna domena kanoniczna (canonical/sitemap/hreflang), pozostałe tylko przekierowują 301, żeby nie dublować SEO; zakup tylko po jawnej zgodzie (D034). Decyzja: ____ (data: ____ ). Bez nowego numeru D; w kodzie `.com` nie występuje.

### Płatności (research: `docs/PAYMENTS-RESEARCH.md`, stan 2026-12-03)

34. **DO DECYZJI ROBERTA – czy w ogóle rozważamy wariant A płatności** (przelew IBAN/SWIFT, ręczne potwierdzenie)? Wymaga umowy i regulaminu pobytu oraz ręcznej wysyłki, a w panelu admina akcji „potwierdź przelew” i „wyślij umowę i regulamin” (`docs/PAYMENTS-RESEARCH.md` §3). ☐ tak ☐ nie ☐ tylko na początek. Decyzja: ____
35. Gdzie mieszkasz i płacisz podatki oraz jaka jest forma prawna wynajmu (osoba fizyczna / działalność w Gruzji / PL / inna)? Od tego zależy dostępność bramek (`PAYMENTS-RESEARCH.md` §2).
36. Jakie konta do wpłat masz lub możesz mieć (TBC, Bank of Georgia, Wise, inne) i w jakich walutach?
37. W jakiej walucie płaci gość (USD / EUR / GEL / PLN) i kto ponosi koszt przewalutowania?
38. Polityka anulacji i los zaliczki: kiedy zaliczka przepada, kiedy jest zwracana (powiązane z D013, zwroty 14 dni)?
39. Czy zaliczka 30% w ciągu 3 dni i reszta 14 dni przed przyjazdem dotyczą też rezerwacji last-minute? Jak wtedy płatność?
40. Czy apartament jest/będzie też na Booking/Airbnb (synchronizacja iCal, pytanie 11)? Wpływa na blokady i podwójne rezerwacje.
41. Kto potwierdza zapytanie w ciągu 24 h (Ty, Konrad, inna osoba) i co przy braku odpowiedzi (automatyczne wygaśnięcie)?
42. Kaucja i opłaty dodatkowe (sprzątanie, media, podatek turystyczny) – czy będą i w jakiej wysokości? (nie aktywujemy bez Twojej decyzji)
43. Zasady banku dla kart zagranicznych: czy Twój bank/bramka przyjmuje karty spoza Gruzji i jakie są prowizje? (do sprawdzenia w banku/u dostawcy)
44. Czy dopuszczasz podmiot w UE (np. do Stripe – wariant C) lub konto firmowe w Gruzji (wariant B)? Kto je założy i ponosi koszty (D034: nic nie zakładamy bez zgody)?
45. Czy rozbudowujemy Przewodnik o kolejne rekomendacje? Jakie (wycieczki z kierowcą, wyjazd do Turcji, inne) i kto dostarcza szczegóły (nazwy, ceny, godziny) oraz zdjęcia? Do czasu odpowiedzi na stronie jest zapowiedź „wkrótce". Odpowiedź: …
46. Czy podawać numer WhatsApp bezpośrednio na stronie (PL/EN), czy dopiero w mailu potwierdzającym rezerwację? Stan dziś: numer jest publicznie na stronie Kontakt (`contact-view.tsx`, dane w `src/lib/site.ts`) jako link wa.me; w dokumentach go nie powielamy. Plusy publikacji: łatwy kontakt, wyższa konwersja zapytań. Minusy: spam i boty, prywatność (czy to numer prywatny, czy dedykowany do wynajmu), RODO i zasada, by nie publikować numerów prywatnych bez zgody właściciela. Opcje: (a) zostaje na stronie; (b) osobny numer/konto WhatsApp Business do wynajmu; (c) tylko formularz i mail, numer po potwierdzeniu rezerwacji. Odpowiedź: …
