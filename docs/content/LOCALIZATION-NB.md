# Norwegian Bokmål (NB) — localization draft, 2027-01-01

Robert asked to prepare Norwegian before merging PR #170. Use Norwegian Bokmål (Norsk (bokmål), language tag nb, Intl nb-NO, Norway flag, left-to-right) as the planned fourteenth locale. Keep PR #170 in draft and do not deploy production or mark it ready before completing integration, CI and live 14-locale verification.

## Prepared
- Full main content in `src/lib/content-extra-nb.ts` (same typed structure as FR).
- Translation-only maps in `src/lib/localization-drafts/*-nb.ts`: navigation and metadata, primary UI, booking/server messages, dates/flights/stay, gallery and tile alt text, weather/clock/seasonal visuals, reviews, insurance (unchanged legal requirements, amounts and caveats), mobile travel (unchanged Magti prices/promotional caveats), international information, exchange calculator, legal editorial draft and existing holiday names, regions, additional FR/JP/CN holidays and dynamic strings.
- 715 source worksheet entries plus 99 common navigation entries, main content, updated holiday names and dynamic additions. No changes to apartment offer, booking policy, watermarks, flights, existing locale registration, current calendar data or currency list. Norway public holidays and NOK are not included in this language-only change; they require separately verified source data and explicit scope.
- `nb-draft.test.ts` provides 15 map/content structure, nonempty string and placeholder checks plus 1 policy/locale smoke test. All 16 passed locally using native Node TS stripping and an assertion runner executing the test callbacks. This is not a full Vitest, TypeScript build or live-preview test.

## Integration / release checklist
- Resolve the existing review-privacy source upload restriction via maintainer (do not duplicate or expose existing controller data). Use the translation-only Bokmål controller and retention text in the legal draft. Review legal translations with a qualified native speaker/owner.
- Extend locale type, routes, language selector and Norway flag; keep NB noindex per D159 until approved.
- Integrate each translated map with existing content, UI, booking, travel, review, legal, weather, gallery and calendar systems, preserving tuple order and the actual live-approved policy configuration. Correct legal placeholders through existing shared controller integration, not copied personal details.
- NB is not yet registered/active; do not activate it in a published or staging build with missing modules or mix English fallback into intended localized surfaces.
- Run TypeScript, unit tests, production build and full source + visual smoke checks for all 14 locales, including booking, accessibility, mobile and calendar. Confirm correct Intl formatting, no unresolved placeholders and that the privacy gate is clear.
- Only then consider merge following repo procedure. Do not merge simply because the existing FR/JA/ZH block has been resolved.

## 02.01.2027 — integracja i rozszerzenie zgodnie z poleceniem Roberta

Konrad potwierdził scalenie #170 do staging po naprawie #172 (zielone CI: lint, typecheck, 392 testy, build). Następny PR wychodzi z aktualnego stagingu. Bokmål jest podłączony do wszystkich map i UI, bez indeksowania nowych wersji przed przeglądem językowym i prawnym. Źródłowa kontrola 14 języków: 112/112; dodatkowe 4 testy porównujące włączone mapy NB z zaakceptowanym materiałem tłumaczeniowym. Środowisko lokalne nie posiada pełnych zależności npm — oficjalny build i testy CI pozostają oddzielną bramką.

Norwegia: 12 wpisów świątecznych na 11 datach w roku 2027, w tym 17 maja (Dzień Konstytucji i Poniedziałek Zielonoświątkowy). Przepisy: https://www.regjeringen.no/no/dokumenter/helligdagsfredloven/id439280/ (§2), https://www.arbeidstilsynet.no/en/pay-and-engagement-of-employees/pay-and-minimum-rates-of-pay (1 i 17 maja); daty potwierdzone 02.01.2027: https://www.timeanddate.com/holidays/norway/2027. Soboty/niedziele oznaczane jak dotychczas, bez wymyślania zastępczych dni. Nie zmieniono dostępności pobytu.

NOK jako 13. waluta i domyślna w NB, przelicznik normalizuje 10 NOK/2.5873 GEL z oficjalnej tabeli NBG (odczyt 02.01.2027, https://nbg.gov.ge/en/monetary-policy/currency), bez zapisywania wartości kursu w UI. Kontrolka regresji: oba kierunki przeliczenia; aktualizacje wciąż pobierane z NBG. Kurs referencyjny nie jest ofertą kantoru.

Dane administratora zachowano w dotychczasowym pliku i nie powielono ich. Produkcji nie zmieniamy; PR do staging, autoscala wyłącznie zielone CI po zatwierdzeniu zgodnie z procedurą.

**Bramka release:** próba 02.01.2027 zapisu istniejącego `src/content/review-privacy.ts` przez konektor ponownie została odrzucona mimo poprawki #172. Weryfikacja lokalna 112/112 obejmowała pełny wpis NB; w gałęzi PR nie modyfikujemy pliku z danymi administratora. Konrad: dodać do istniejącej mapy `reviewPrivacy` klucz `nb` z przetłumaczoną etykietą kontrolera i retencją z `src/lib/localization-drafts/legal-nb.ts`; zastąpić token `{controller}` istniejącym `PRIVACY_CONTROLLER` (bez powielania danych w innych plikach). Nie oznaczać PR jako ready i nie scalać przed tą zmianą oraz zielonym CI. Wszystkie pozostałe mapy i obrazy przygotowane.
