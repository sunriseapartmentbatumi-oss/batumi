# Jak Robert kontynuuje pracę z Claude

Nie zakładamy dostępu do GitHub Copilot ani do wcześniejszych sesji – całą wiedzę zawiera repozytorium.

## 1. Start sesji
- **Claude Code** (terminal): `git clone` repo, `cd`, `npm install`, `cp .env.example .env.local` (wartości od Konrada), uruchom `claude`. Claude sam wczyta `CLAUDE.md`.
- **Claude w przeglądarce**: dołącz repo/pliki lub wklej `CLAUDE.md` i `docs/DECISIONS.md` na początku rozmowy.
- Pierwsza wiadomość, np.: „Przeczytaj CLAUDE.md i docs/DECISIONS.md, podsumuj stan projektu i następne kroki.”

## 2. Co przeczytać najpierw
`CLAUDE.md` → `README.md` → `docs/DECISIONS.md` (co ustalone, co `Open`) → `docs/stage-0/pytania_do_wlasciciela.md` (Twoja część A).

## 3. Odpowiedzi na listę pytań
Wklej Claude odpowiedzi przy numerach pytań (np. „6. Cena: … USD za noc”). Poproś: „Zaktualizuj `rejestr_faktow.csv` (status potwierdzone, źródło, data), `src/lib/site.ts` i `docs/DECISIONS.md`, zrób PR do `staging`.” Dane faktów podawaj sam – Claude ma nie zgadywać; brak odpowiedzi zostaje `[DO POTWIERDZENIA]`.

## 4. Zmiany krok po kroku
1. Claude pracuje na gałęzi od `staging` i otwiera PR do `staging` (D075).
2. Poczekaj na zielone CI, sprawdź efekt na `https://test.sunriseapartmentbatumi.pl` (pomocniczo `test-sunrise-batumi.vercel.app`).
3. PR do `staging` scala się automatycznie po zielonym CI (§6c, D075); `main`/produkcja – merge wyłącznie człowiek (Ty lub Konrad) po Twojej zgodzie (D033).
4. Zmiany schematu bazy: Claude dodaje nowy plik migracji; po merge stosuje się automatycznie (Preview przy `staging`, produkcja przy `main`) – nic nie wklejasz ręcznie, `docs/SETUP.md` §6a.

## 5. Zatwierdzanie publikacji (produkcja)
Publikacja = PR `staging` → `main`. Powiedz wprost w rozmowie z Claude: „Zatwierdzam publikację na produkcję (Robert)” i zmerguj PR w GitHub. Claude sam nigdy nie merguje ani nie publikuje (D033). Własna domena, płatne plany i konta – tylko po Twojej zgodzie (D034).

Gość widzi potwierdzenie z numerem rezerwacji i może sprawdzić status na `/rezerwacja/status` (numer + e-mail). Ceny i zasady to nadal `[DO POTWIERDZENIA]`.

W panelu `/admin`: pulpit (liczniki, najbliższe przyjazdy/wyjazdy), Rezerwacje (filtry, szczegóły, „Pobierz CSV”), Kalendarz (rezerwacje i blokady).

## 6. Powiadomienia e-mail
Przypomnienia o zameldowaniu: dzienny schedule Vercel dla potwierdzonych rezerwacji (parametry: KOMUNIKACJA-Z-GOSCIEM) (SETUP §6g; wymaga migracji `reminder_sent_at`, `CRON_SECRET` i włączonych maili do gości). Kopia danych: `/admin/kopia` (procedura w `docs/SETUP.md` §6f). Gość dostaje mail „zgłoszenie przyjęte” od razu po zapisie zgłoszenia (G1) i mail potwierdzający po ręcznej akceptacji w panelu (G2) – oba tylko gdy skonfigurowano zweryfikowaną domenę nadawcy i zastosowano migrację. Nowe zapytanie uruchamia alerty e-mail i SMS do właściciela zgodnie z konfiguracją (SETUP §6e).

Nowa rezerwacja wysyła mail do właściciela przez Resend (konfiguracja: `docs/SETUP.md` §6e). Na razie dochodzi tylko na adres konta Resend; maile do gości wymagają własnej domeny (pytanie 23). Jeśli maila nie ma: spam, zakładka Emails w Resend, `/admin/diagnostyka`.

## 6a. Zdjęcia w galerii

Galeria na stronie głównej czyta listę z `src/lib/gallery.ts`. Dodanie/podmiana zdjęcia: (1) wrzuć plik JPG do `public/galeria/` (czytelna nazwa, np. `balkon-widok.jpg`, najlepiej do ok. 1600 px szerokości); (2) dopisz wpis `{ file, width, height, alt }` w tym pliku – kolejność wpisów = kolejność na stronie; (3) `alt` po polsku opisuje tylko to, co widać na zdjęciu (bez twierdzeń o cenach, odległościach itd.); (4) przed dodaniem sprawdź, że na zdjęciu nie ma twarzy, dokumentów ani danych osobowych (uwaga na odbicia w lustrach); (5) test `npm run test` sprawdza, czy pliki z manifestu istnieją. Obecne zdjęcia pochodzą z Facebooka (niska rozdzielczość) – docelowo do podmiany; brak jeszcze zdjęcia balkonu/widoku.

Slider w nagłówku używa ilustracji AI (`src/lib/hero-art.ts`, pliki w `public/batumi-ai/`, opis: `docs/content/HERO-AI-AND-MUSIC.md`). Dawne zdjęcia z Wikimedia Commons zostały usunięte; strona `/zdjecia` opisuje pochodzenie obrazów.

„Spacer po pokojach” (`src/app/room-tour.tsx`) bierze pokoje z `rooms` w tym samym pliku: `photos` to nazwy plików z manifestu (bez duplikowania), opcjonalne `video` (plik w `public/galeria/`, np. `sypialnia.mp4`) i `panorama` (adres https panoramy 360°) pojawiają się dopiero po wpisaniu. Opisy pokoi tylko z potwierdzonych faktów.

## 6b. Tłumaczenia (wersja EN)

- PL jest domyślny (bez prefiksu), EN pod `/en/*` z angielskimi segmentami (`/en/guide`, `/en/contact`, `/en/booking`, `/en/photos`). Mapa ścieżek: `routePath` w `src/lib/i18n.ts`.
- Teksty w jednym miejscu: treści stron – `src/lib/site.ts` (PL) i `src/lib/content-en.ts` (EN, ten sam kształt); napisy interfejsu, formularze, menu, stopka, komunikaty błędów – `src/lib/ui-strings.ts` (`uiPl`, `uiEn`); alt-y i nazwy pokoi EN – `src/lib/gallery-en.ts` (klucz = nazwa pliku).
- Zmiana tłumaczenia = edycja pliku EN. Nowy tekst: dodaj klucz w PL i EN (typ `uiEn: typeof uiPl` wymusza komplet). Nowy komunikat błędu z serwera: dopisz do `serverMessages` w `uiEn`.
- Treści niepotwierdzone w PL (`[DO POTWIERDZENIA]`) pozostają takie w EN. Panel `/admin` zostaje po polsku.
- Mail do gościa wychodzi w języku, w którym złożono zgłoszenie (język z formularza, bez migracji).

## 6c. Auto-merge do `staging`

Job `automerge` w `.github/workflows/ci.yml` (zwykły event `pull_request`, bez checkoutu) włącza auto-merge (`gh pr merge --auto --merge`) dla każdego PR (nie-draft, z tego samego repo) do `staging`; scalenie następuje po zielonym checku `checks`. PR-y do `main` (publikacja) nie są scalane automatycznie – wymagają jawnej zgody (D033/D034).

## 6d. Hero: panel tekstu

`.hero-caption` (src/app/globals.css) musi mieć `height:auto` i `overflow:visible` – bez wewnętrznego scrolla, akapity na pełną szerokość, CTA w jednym rzędzie z ramkami. Nie przywracaj `height:24%` + `overflow:auto` (commit 68f082f to cofnął; naprawa w #48). Jeśli ktoś chce wrócić do panelu o stałej wysokości (np. 24%) z wewnętrznym scrollem lub zasłaniającego zdjęcie, agent MA najpierw wyraźnie ostrzec, że to zakrywa treść i jest nieergonomiczne (ucięty tekst, scroll w panelu, gorzej na mobile); jeśli Robert mimo to chce – wykonać zmianę, bo to on decyduje o wyglądzie (ostrzeżenie, nie blokada).

## 7. Gdy coś nie działa
Zaloguj się do `/admin/diagnostyka` na danym środowisku; błędy szczegółowe: Vercel → Logs, szukaj `[db-error]`. Tam jest też przycisk „Wyślij testowy e-mail”, metryki rezerwacji i ostatnie błędy (wymaga opcjonalnej migracji `app_events`, patrz SETUP §6c). Konfiguracja środowisk i admina: `docs/SETUP.md`.


## 8. Stan po wydaniach z 1.01.2027

Aktualne podsumowanie wdrożeń, decyzji D149–D157, premiery na Facebooku i dalszych działań: [DAILY-2027-01-01.md](DAILY-2027-01-01.md). Ostatnie wydanie kodu produkcyjnego tego dnia: #165 (favicon); #167 to zamknięcie D156 w dokumentacji. Opis dodawania galerii i slidera w §6a dotyczy pierwotnego układu plików: od D152–D155 należy stosować [BRANDED-MEDIA](content/BRANDED-MEDIA.md), wersje publiczne z trwale zapisanym logo i źródła wyłącznie w prywatnym archiwum. Nie przywracać źródeł do Git. Historyczne wersje w Git/Vercel zostają bez zmian (D156, rozstrzygnięte przez Konrada 2027-01-01: bez realizacji technicznej).
