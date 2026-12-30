# Opinie na stronie apartamentu
Robert poprosił 30.12.2026 o sekcję „Opinie” na końcu strony, dla odwiedzających. Nie tworzymy ani nie publikujemy opinii przykładowych.

- Formularz dostępny bez konta; opcjonalny pseudonim, ocena 1–5, opinia 10–1500 znaków i potwierdzenie publikacji po moderacji. Wszystkie 10 języków.
- Autorzy nie są weryfikowani według rezerwacji; komunikat widoczny na stronie. Publikujemy wyłącznie zaakceptowane opinie, w oryginalnym języku autora. Brak danych nie jest pustą listą; awaria jest oznaczona osobno.
- Administrator w /admin/opinie decyduje o publikacji, może wycofać wpis do moderacji/odrzuconych i usunąć odrzucony. Ocena negatywna sama nie uzasadnia odrzucenia. Odrzucać spam, dane prywatne i treści nie na temat; nie publikować danych kontaktowych.
- Formularz: walidacja klient/serwer/DB, honeypot, minimalny czas wypełnienia; odrzucamy oczywiste linki i dane kontaktowe. Tekst renderowany bez HTML. Limit 3 zaakceptowanych zgłoszeń na dobę UTC dla technicznego pseudonimu sieci + limit globalny 100/dobę, transakcyjnie w PostgreSQL. HMAC zmienia się codziennie, liczniki oddzielone od opinii; nie zapisujemy surowego IP ani nie logujemy treści.
- Migracja: 20261230140000_apartment_reviews.sql; RLS i uprawnienia RPC tylko dla service_role, odczyt publiczny tylko opublikowanych, moderacja wyłącznie admin. Po zastosowaniu migracji w środowisku testowym sprawdzić formularz i panel, a przed produkcją zatwierdzić zasady moderacji oraz treść/okres retencji polityki prywatności opinii. Nie testować przez prawdziwe zgłoszenia na produkcji.
- Bez dodatkowych usług, kluczy ani kont. Korzysta z istniejącego SUPABASE_SERVICE_ROLE_KEY (wyłącznie po stronie serwera). Bez e-maila/SMS i bez zmian rezerwacji.
