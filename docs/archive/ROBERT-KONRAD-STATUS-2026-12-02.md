> **ARCHIWUM** – migawka z 2026-12-02; stan PR, `main` i pole hero są nieaktualne – aktualny stan: `docs/AUDYT-I-PLAN.md`. Zachowane bez zmian treści poniżej.

# Sunrise Apartment Batumi — wspólny stan Roberta i Konrada

Stan na **2 grudnia 2026 r.**, po aktualizacji dźwięku i czwartego slajdu.

## 1. Gdzie oglądać i gdzie pracować

| Miejsce | Stan |
|---|---|
| [Stała strona testowa](https://test.sunriseapartmentbatumi.pl/) | `staging` na commicie [`4d973c9`](https://github.com/sunriseapartmentbatumi-oss/batumi/commit/4d973c9828d2c24e42fa3a05571f354959980b27). Zasady pobytu, glob i widżety trafiły tu przez [PR #43](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/43). |
| [Najnowszy podgląd Vercel](https://batumi-git-feat-dzwieki-bulwaru-batumi1.vercel.app/) | Otwarty roboczy [PR #44](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/44) do `staging`. Zawiera dźwięki Bulwaru Batumi i nowy czwarty slajd. Sprawdzona wersja `decd7b9`. |
| [Gałąź produkcyjna `main`](https://github.com/sunriseapartmentbatumi-oss/batumi/tree/main) | W chwili sprawdzenia wskazywała commit `3121934` z 25 listopada. Dzisiejsze wdrożenia obejmowały środowisko testowe i podgląd PR. |

Kod i dokumentacja są w GitHubie. Oryginały zdjęć i lokalne materiały robocze wymagają osobnego przekazania.

## 2. Co zrobiliśmy 2 grudnia

### Na stagingu

- **Zasady pobytu.** Do trzech dorosłych bez dzieci lub do dwóch dorosłych z maksymalnie dwojgiem dzieci. Standardowe zameldowanie od **14:00**, a wymeldowanie do **11:00** czasu Batumi. Robert uzgadnia godzinę zameldowania z gośćmi według planowanego przyjazdu i potwierdza ją w recepcji. Godziny uwzględniono w ofercie, przy formularzu i w szablonie przypomnienia. [Decyzja D108](../DECISIONS.md) · [PR #43](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/43)
- **Formularz rezerwacji i panel administracyjny.** Formularz PL/EN ma kalendarz wyboru przyjazdu i wyjazdu, blokadę zajętych nocy, liczniki gości i ekran z numerem rezerwacji. Serwer sprawdza termin i limit gości. W kodzie ustawiono widoczność osobnej listy „Zajęte terminy” tylko w środowisku testowym. Odświeżono też wygląd panelu administracyjnego, listy rezerwacji i oznaczeń statusu. [PR #37](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/37) · [PR #40](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/40) · [PR #41](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/41)
- **Glob i spacer fotograficzny.** Między zegarem a pogodą pojawił się glob o średnicy około **5 cm (189 px)** z widoczną granicą dnia i nocy. Pełny obrót trwa **5 minut**. Kliknięcie otwiera okno spaceru ze zdjęciami poszczególnych pomieszczeń. Dodano pauzę animacji, obsługę klawiatury i wersję dla preferencji ograniczenia ruchu. [PR #33](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/33) · [PR #43](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/43)
- **Czas i pogoda w Batumi.** Zegar, glob i pogoda są w jednym rzędzie na dużym ekranie i w kolumnie na telefonie. Widżet pogody korzysta z prognozy MET Norway aktualizowanej co 15 minut. Animacje pokazują m.in. słońce, chmury, deszcz, śnieg, burzę i wiatr sztormowy. Na ciemnym tle napisy są białe. Zegar pokazuje czas Batumi, w dzień dobiera jaśniejsze tło do pogody, w nocy stosuje ciemne tło i białe napisy. W widżecie widać aktualną fazę Księżyca. [Dokumentacja widżetów](../content/BATUMI-NOW.md)
- **Układ strony i typografia.** Przewijane pole tekstowe zajmuje dolne **24%** kadru. Opis wykorzystuje szerokość pola, a przycisk „Zapytaj o termin” mieści się obok informacji o apartamencie na większych ekranach. Sterowanie slajdami, atrybucja i przycisk dźwięku są pod zdjęciem. Zastosowano **Manrope** w całym serwisie PL/EN oraz w panelu administracyjnym. Strona główna pokazuje sześć ilustracji z oznaczeniem AI. [PR #34](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/34) · [PR #38](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/38) · [PR #39](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/39) · [PR #43](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/43)
- **Galeria i treść oferty.** Galeria obejmuje 18 zdjęć wnętrza, balkonu i łazienki z suszarką. Zamieniono miejscami zdjęcia 3 i 4 sypialni. Uwydatniono góry w widokach z balkonu i oznaczono poglądową skalę. Usunięto nieużywane zdjęcia z Wikimedia Commons. Opracowano opis odległości od morza i plaży jako około **200 m w linii prostej**. Najkrótsza trasa piesza pozostaje do potwierdzenia. [Retusz zdjęć](../content/PHOTO-RETOUCH.md) · [Pomiar odległości](../content/SEA-DISTANCE.md) · [PR #36](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/36)

### W podglądzie PR #44

- **Dźwięki Bulwaru Batumi.** Dodano 68-sekundową pętlę stereo. W miksie słychać fale na kamieniach, spokojny szum miasta, odległy gwar i delikatną partię strun inspirowaną adżarskim chonguri. Strona próbuje odtworzyć dźwięk przy wczytaniu. Przycisk „Wyłącz dźwięki bulwaru” zatrzymuje odtwarzanie. Jeśli przeglądarka zablokuje autostart, „Włącz dźwięki bulwaru” pozwala zacząć ręcznie. Film lub ukrycie karty wstrzymuje dźwięk.
- **Czwarty slajd „I ❤️ BATUMI”.** Zdjęcie Roberta opracowano w stylu ilustracji AI na stronie głównej, w świetle zachodu słońca. Zastąpiło ilustrację wejścia La Quinta. Osobny pionowy kadr pozwala na telefonie zobaczyć cały napis nad polem tekstowym. [PR #44](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/44)

### Weryfikacja

Lint, TypeScript, **78 testów** i build Next.js przeszły dla obu zestawów zmian. W Chromium sprawdzono układ widżetów i panelu tekstowego, spacer z klawiatury, animacje pogody, fazy Księżyca, odtwarzanie dźwięku z autostartem i jego blokadą oraz czwarty slajd w czterech rozmiarach ekranu. GitHub Actions zakończyło się pomyślnie dla PR #43. Vercel potwierdził podgląd PR #44, a oba kadry porównano z plikami w repozytorium. [Kontrole PR #43](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/43/checks) · [Weryfikacja PR #44](https://github.com/sunriseapartmentbatumi-oss/batumi/pull/44)

## 3. Otwarte sprawy

1. **Metraż.** Robert podał **40,41 m² plus balkon około 6 m²**. W aktualnym kodzie i podglądzie nadal występuje **42 m²**. Do korekty pozostają polskie i angielskie opisy, metadane i dane strukturalne.
2. **Spacer 360° i film.** Do czasu przygotowania panoramy dostępny jest spacer fotograficzny. Robert przekazał film Konradowi. Hosting i podłączenie filmu pozostają do potwierdzenia.
3. **Dźwięki i czwarty slajd.** PR #44 oczekuje na przegląd i scalenie do `staging`.
4. **Regulamin i płatności.** Zasady opisane w dokumentach z 1 grudnia trzeba uzgodnić z logiką formularza, bazy i planowanej bramki.

## 4. Zaakceptowane wymagania biznesowe — do integracji przez Konrada

Źródłem szczegółów są:
- [Status z 1 grudnia](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/status-projektu-2026-12-01/docs/PROJECT-STATUS-2026-12-01.md).
- [Aktualizacja zasad pobytu](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/zasady-pobytu-2026-12-01/docs/BOOKING-RULES-UPDATE-2026-12-01.md).
- [Plan integracji](https://github.com/sunriseapartmentbatumi-oss/batumi/blob/docs/plan-integracji-2026-12-01/docs/INTEGRATION-PLAN-2026-12-01.md).

Do integracji pozostają ustalenia o minimum **2 noclegach**, rozliczeniu pobytu w **USD**, braku kaucji oraz harmonogramie wpłat, anulowania, zwrotów i odpowiedzialności za szkody. **Termin zwrotów 14 dni zastępuje wcześniejsze 30 dni**. Przegląd prawny i prawo właściwe pozostają otwarte.

Docelowo bramka płatnicza, automatyczna informacja o wpłacie i integracja z TBC; Przelewy24 pożądane, wykonalność dla USD do sprawdzenia. Automatyczne przywrócenie po spóźnionej wpłacie tylko gdy termin nadal wolny, atomowo i z obsługą powtórnych zdarzeń. Nie deklarować gotowej integracji. Nie uruchamiać funkcji Open ani przepływu dokumentów tożsamości bez rozwiązania zaparkowanych kwestii.

## 5. Treści i materiały do dalszej pracy z Robertem

- Przewodnik: starówka i zabytki, port i rejs, delfinarium, wyjazd do Turcji: Rize, pola herbaciane, stara turecka wieś, pijalnia herbaty na wzgórzach, bazar Hopa.
- Robert doprecyzował główny cel górskiej wycieczki: **restauracja w Zeda Chkhutuneti**. Konkretna nazwa lokalu, wodospad, monastyr, trasa, godziny pokazów i aktualne koszty pozostają do weryfikacji.
- Orientacyjna propozycja przejazdu z prywatnym kierowcą: **150 GEL za samochód, maks. 4 osoby**; potwierdzić przed wyjazdem. Nie przedstawiać dawnych kosztów posiłku ani napiwku jako aktualnego cennika.
- Robert ma dostarczyć zdjęcia i filmiki z wymienionych atrakcji. Nie są jeszcze dołączone do kompletnej sekcji przewodnika.
- SABABA przy wejściu: deklarowana przez właściciela zniżka 20% po pokazaniu karty apartamentu — sprawdzić aktualność przed ostatecznym opisem.
- Nie publikować jako faktu twierdzeń o 95% przylotów do Kutaisi, zawsze najtańszym eSky, gwarantowanych 14 godzinach w Stambule czy lotnisku Batumi poniżej 1 km bez osobnej weryfikacji.

## 6. Dokumenty i numeracja

Pełne lokalne D077–D100 i zmieniony rejestr faktów zostały wcześniej odnalezione w materiałach roboczych. Nie są w całości zintegrowane ze staging. Zachować istniejące repozytoryjne **D077–D083**. Plan: lokalne D077–D100 → **D084–D107**, po ponownej kontroli zajętych ID. Zmieniać odwołania według źródła i znaczenia, bez globalnego zastępowania numerów.

Do publicznego repo trafiają zredagowane wymagania i dokumentacja techniczna. Sekrety, rachunki bankowe, prywatne numery alertów/kierowcy, dokumenty własności i tożsamości oraz dane gości pozostają poza repo. Materiały operacyjne przekazywać bezpiecznym kanałem, nie w publicznym PR.

## 7. Kolejność dla Konrada

1. Przejrzeć dźwięki i czwarty slajd w PR #44 przed scaleniem do `staging`.
2. Uzgodnić poprawkę metrażu **40,41 m²** w kodzie i dokumentacji oraz rozstrzygnąć numerację decyzji.
3. Przejrzeć film, ustalić hosting i sprawdzić materiały do panoramy 360°.
4. Odebrać od Roberta multimedia i uzupełnić przewodnik po sprawdzeniu nazw, tras i cen.
5. Doprecyzować bramkę USD, testy reguł rezerwacji i przegląd prawny. Migracje dodawać jako nowe pliki i stosować ręcznie. [Nieaktualne od 2026-12-30: migracje są automatyczne, D072.]
