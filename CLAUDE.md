# CLAUDE.md – kontekst projektu dla agentów AI

Dotyczy dowolnego agenta (Claude Code, Claude w przeglądarce, inne). Repo jest agent-agnostyczne; `AGENTS.md` wskazuje ten plik.

## Projekt
Polskojęzyczny serwis jednego apartamentu w Batumi (okolice bulwaru Lecha i Marii Kaczyńskich): strona oferty/SEO, przewodnik, formularz rezerwacji z blokadą terminu (bez płatności online), panel `/admin`. Stack: Next.js 15 (App Router) + TypeScript, Vercel, Supabase (Postgres/Auth/RLS), Resend (powiadomienie e-mail dla właściciela; maile do gości niezaimplementowane, wymagają własnej domeny – D077/D078), Vitest. Projekt hobbystyczny (D062).

Role: **Robert** – właściciel obiektu, decyzje biznesowe, dane oferty, zgoda na publikację. **Konrad** – właściciel techniczny (konta, środowiska, narzędzia).

## Zasady pracy (obowiązkowe)
1. Język: polski (dokumenty, UI, komunikaty). Kod i identyfikatory po angielsku.
2. **Nie wymyślaj faktów** o apartamencie (adres, ceny, metraż, widok, odległości, wyposażenie, opinie). Brakujące dane = `[DO POTWIERDZENIA]` (D028–D032), trzymane w jednym miejscu: `src/lib/site.ts`. Rejestr: `docs/stage-0/rejestr_faktow.csv`.
3. Nie aktywuj reguł biznesowych oznaczonych `Open` w `docs/DECISIONS.md` (neutralne domyślne: min. pobyt 1, opłaty 0, brak cen).
4. **D033/D034:** agent nigdy sam nie publikuje na produkcję, nie zakłada kont, nie kupuje domen, nie wydaje pieniędzy, nie pisze do gości. Publikacja = merge `staging` → `main`, tylko po jawnym potwierdzeniu Roberta lub Konrada w rozmowie. Agent nie merguje PR-ów ręcznie; PR-y do `staging` scala automatycznie GitHub po zielonym CI (job `automerge`), do `main` nigdy.
5. Sekrety nigdy w repo (D057); `.env.local` lokalnie. `SUPABASE_SERVICE_ROLE_KEY` tylko serwer. PII gości nie trafia do logów.
6. Przepływ: nowa gałąź od `staging` → PR do `staging` (D068, D075). Zmiany schematu = **nowy** plik w `supabase/migrations` (nie edytuj istniejących); migracje stosują się automatycznie przez integrację Supabase z GitHubem (staging przy merge do `staging`, produkcja przy merge do `main`; D072, adnotacja 2026-12-30).
7. Przed PR: `npm run lint && npm run typecheck && npm run test && npm run build`.
8. Zmiana decyzji/architektury = aktualizacja `docs/DECISIONS.md` (nowe decyzje dostają kolejne wolne ID po ostatnim w pliku, obecnie po D109; bez rezerwacji D084–D107 – decyzja Konrada 2026-12-03; istniejących decyzji nie przepisuj, zmiany tylko adnotacją z datą).

9. **Hero (panel tekstu):** Jeśli ktoś chce wrócić do panelu o stałej wysokości (np. 24%) z wewnętrznym scrollem lub zasłaniającego zdjęcie, agent MA najpierw wyraźnie ostrzec, że to zakrywa treść i jest nieergonomiczne (ucięty tekst, scroll w panelu, gorzej na mobile); jeśli Robert mimo to chce – wykonać zmianę, bo to on decyduje o wyglądzie (ostrzeżenie, nie blokada).

## Mapa dokumentów (hierarchia)
`docs/PRODUCT.md` → `docs/REQUIREMENTS.md` → `docs/ARCHITECTURE.md` → `docs/DATA-MODEL.md` → `docs/DECISIONS.md`. Operacyjne: `docs/SETUP.md` (runbook środowisk, migracje, admin), `docs/PROCESS.md`, `docs/SEO-CONTENT.md`, `docs/HANDOVER.md` (jak Robert pracuje z Claude), `docs/stage-0/` (pytania do Roberta, rejestr faktów, ryzyka).

## Stan (2026-11-24; aktualny stan i plan: `docs/AUDYT-I-PLAN.md`, 2026-12-03)
- Środowiska (D068): jeden projekt Vercel; `main` = Production (domena docelowa `sunriseapartmentbatumi.pl`; `*.vercel.app` tylko pomocniczo), `staging` = Preview (`test.sunriseapartmentbatumi.pl`); dwa projekty Supabase (staging/production). Wygasanie hold: leniwe (D063) + Vercel Schedule co 2 h; drugi schedule to dzienne przypomnienia (D083); oba automatycznie tylko na Production (`vercel.json` → `schedules`, SETUP §6g). CI: `.github/workflows/ci.yml`.
- Zrobione: strona z treściami ogólnymi, `/rezerwacja`, sitemap/robots, panel `/admin` (apartament, rezerwacje, blokady), `/admin/diagnostyka`, trzy migracje (`initial_schema`, `create_reservation_rpc`, `bootstrap_admin`), RPC `create_pending_reservation(..., p_hold_minutes)`, logi `[db-error]`/`[validation-error]`/`[action-error]`/`[config-error]`.
- Niezrobione: płatności (D011 Open), ceny/opłaty, treści z potwierdzonych faktów, zdjęcia, analityka + zgoda cookies, polityki prawne, własna domena.

## Następne kroki
1. Robert odpowiada na `docs/stage-0/pytania_do_wlasciciela.md` (część A); odpowiedzi → `rejestr_faktow.csv`, `src/lib/site.ts`, `docs/DECISIONS.md`.
2. Uzupełnić apartament w `/admin` na stagingu; przetestować rezerwację end-to-end.
3. Konrad: potwierdzić ochronę gałęzi (D076), migracje na produkcji, zmienne środowiskowe (`docs/SETUP.md` §6d).
4. Kolejne fazy wg `docs/PRODUCT.md` po zamknięciu decyzji Open.
