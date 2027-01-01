# Favicon i ikony Sunrise — D157 (01.01.2027)

Robert zaakceptował przygotowanie czytelnej ikony na podstawie pełnego kolorowego logo Sunrise, sprawdzenie na stagingu i publikację po weryfikacji. Uproszczony znak zachowuje złote słońce, góry Kaukazu, morską falę i granatowo-złoto-turkusową paletę; nie zawiera drobnego napisu, nie zastępuje pełnego logo z adresem witryny ani znaków wodnych (D151–D155).

| Plik | Rozmiar | Cel |
|---|---|---|
| `src/app/favicon.ico` | 16, 32, 48, 96 px | stabilny /favicon.ico, karty przeglądarki |
| `src/app/icon.png` | 96 × 96 | favicon PNG, metadane Next.js |
| `src/app/apple-icon.png` | 180 × 180 | iPhone/iPad |
| `public/icon-192.png` | 192 × 192 | manifest |
| `public/icon-512.png` | 512 × 512 | manifest i źródło pozostałych ikon |

Stary `src/app/icon.svg` usunięto, by przeglądarki nie wybierały równolegle poprzedniej ikony. Next.js automatycznie wprowadza metadane ikon (konwencja plików App Router), bez zmian layoutów i wersji językowych. Zachowane adresy favicon.ico, apple-icon.png i manifestu. Wersja produkcyjna ma dostęp do plików dla wyszukiwarek; staging nadal noindex. 
Odtworzenie po zmianie głównej ikony: `node scripts/generate-icons.mjs` (ImageMagick 7); skrypt nie generuje OG ani nie korzysta ze starych zdjęć bez znaku wodnego. Testy `src/lib/brand-icons.test.ts` sprawdzają rozmiary, zawartość ICO, manifest i brak starego SVG.

Źródła wymagań (sprawdzone 1.01.2027): [Google Search Central](https://developers.google.com/search/docs/appearance/favicon-in-search?hl=pl), [Next.js: App Icons](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons). Google zaleca kwadratową ikonę większą niż 48 px, spójność z marką, stabilny URL i możliwość pobrania przez roboty. Poprawne wdrożenie nie gwarantuje wyświetlenia w wynikach Google — aktualizacja zależy od następnego indeksowania i decyzji wyszukiwarki. Pamięć podręczna przeglądarek może chwilowo wyświetlać poprzednią ikonę.

Nie zmieniać głównego logo, zdjęć, OG, płatności, nawigacji, prywatnego archiwum, danych rezerwacji ani reguł indeksowania. Publikacja po potwierdzonym CI i sprawdzeniu wersji testowej.
