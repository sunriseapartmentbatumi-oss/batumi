# Plan integracji ustaleń — 1 grudnia 2026

## Zakres

Przygotować integrację potwierdzonych informacji właściciela z dokumentacją i treściami serwisu. Ten dokument jest planem, nie potwierdzeniem wdrożenia nowych reguł. Zdjęcia i projekt wizualny pozostają na późniejszy etap.

## Decyzje i odwołania

Na sprawdzonym staging istnieją decyzje D001–D083. Lokalne materiały z 29 listopada zawierają osobny blok D077–D100. Zachować istniejące decyzje repozytorium i przenumerować lokalny blok o +7: D077–D100 → D084–D107. Przed integracją ponownie sprawdzić wolne numery. Odwołania aktualizować według źródła i znaczenia, bez globalnej zamiany. Nowe ustalenia otrzymają kolejne wolne ID po uzgodnieniu pełnego rejestru.

## Kolejność

1. Porównać odzyskany rejestr faktów i pełne lokalne decyzje ze staging. Zachować oryginały w materiałach roboczych poza publicznym repozytorium.
2. Przygotować publiczne wersje docs/DECISIONS.md, docs/REQUIREMENTS.md, docs/DATA-MODEL.md, docs/stage-0/rejestr_faktow.csv i aktualizację CLAUDE.md. Rozróżnić ustalenia od funkcji już wdrożonych.
3. Przygotować treści: apartament i wyposażenie, zasady pobytu, dojazd, okolica, przewodnik po atrakcjach. Weryfikacji wymagają odległości piesze, informacje transportowe, zniżki i zakres wycieczek. Nie publikować niepotwierdzonych obietnic.
4. Zmiany logiki rezerwacji wdrażać oddzielnie po integracji decyzji. Nie aktywować reguł Open. Zmiany schematu wyłącznie w nowych migracjach, stosowanych ręcznie przez człowieka najpierw na staging.
5. Przed PR wykonać kontrole wymagane przez CLAUDE.md i odnotować rzeczywiste wyniki. Ten zapis przez API nie oznacza uruchomienia lint, typecheck, test ani build.

## Ochrona materiałów

Do publicznego repozytorium nie trafiają sekrety, dane bankowe, prywatny numer odbiorcy alertów, dokumenty tożsamości ani multimedia. Dane prywatnych usługodawców pozostają poza repozytorium. Operacyjne procedury wymagające takich danych przechowywać w materiałach roboczych.

## Przepływ

Zmiany na osobnej gałęzi od staging, następnie PR do staging. Bez merge'a przez agenta, force-pusha i publikacji produkcyjnej. Zapis pliku na GitHubie nie oznacza wdrożenia treści na stronę.
