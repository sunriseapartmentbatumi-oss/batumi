import type { Locale as PublicLocale } from "@/lib/languages";
import { nightsBetween } from "./availability";

// Reguły rezerwacji z konfiguracji apartamentu (properties). Sezon to powtarzalny co roku zakres "MM-DD".
// Brak sezonu (null) = brak ograniczenia. Blokady terminów (calendar_blocks) działają niezależnie.
export type BookingRules = { minNights: number; seasonStart: string | null; seasonEnd: string | null };

// Wartość neutralna, gdy konfiguracja jest niedostępna (np. przed zastosowaniem migracji).
export const DEFAULT_RULES: BookingRules = { minNights: 1, seasonStart: null, seasonEnd: null };

const MD = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
export const isMonthDay = (v: unknown): v is string => typeof v === "string" && MD.test(v);

export function normalizeRules(row: { minimum_stay_nights?: unknown; season_start?: unknown; season_end?: unknown } | null | undefined): BookingRules {
  const n = Number(row?.minimum_stay_nights);
  const minNights = Number.isInteger(n) && n >= 1 ? n : 1;
  const ok = isMonthDay(row?.season_start) && isMonthDay(row?.season_end) && row.season_start !== row.season_end;
  return { minNights, seasonStart: ok ? (row!.season_start as string) : null, seasonEnd: ok ? (row!.season_end as string) : null };
}

const hasSeason = (r: BookingRules) => Boolean(r.seasonStart && r.seasonEnd);

// Okna sezonu dotyczące roku `year` (dla sezonu przechodzącego przez przełom roku koniec jest w roku następnym).
function windows(rules: BookingRules, year: number): { from: string; to: string }[] {
  const wraps = rules.seasonStart! > rules.seasonEnd!;
  return [year - 1, year].map((y) => ({ from: `${y}-${rules.seasonStart}`, to: `${wraps ? y + 1 : y}-${rules.seasonEnd}` }));
}

// Dzień kalendarza leży w sezonie (włącznie z oboma końcami).
export function isDateInSeason(date: string, rules: BookingRules): boolean {
  if (!hasSeason(rules)) return true;
  return windows(rules, Number(date.slice(0, 4))).some((w) => w.from <= date && date <= w.to);
}

// Cały pobyt mieści się w jednym oknie sezonu: przyjazd >= początek, wyjazd <= koniec (włącznie).
// Ostatnia dozwolona noc to noc przed dniem końca sezonu; wyjazd w dniu końca sezonu jest dozwolony.
export function isStayInSeason(checkIn: string, checkOut: string, rules: BookingRules): boolean {
  if (!hasSeason(rules)) return true;
  return windows(rules, Number(checkIn.slice(0, 4))).some((w) => w.from <= checkIn && checkOut <= w.to);
}

export type StayRuleError = { kind: "min_nights"; minNights: number } | { kind: "season"; start: string; end: string };

export function checkStayRules(checkIn: string, checkOut: string, rules: BookingRules): StayRuleError | null {
  if (nightsBetween(checkIn, checkOut) < rules.minNights) return { kind: "min_nights", minNights: rules.minNights };
  if (!isStayInSeason(checkIn, checkOut, rules)) return { kind: "season", start: rules.seasonStart!, end: rules.seasonEnd! };
  return null;
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMonthDay(md: string, locale: PublicLocale): string {
  const m = Number(md.slice(0, 2));
  const d = Number(md.slice(3));
  return locale !== "pl" ? `${d} ${MONTHS_EN[m - 1]}` : `${d}.${String(m).padStart(2, "0")}`;
}

function nightsPl(n: number): string {
  return n === 1 ? "1 noc" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? `${n} noce` : `${n} nocy`;
}

// Komunikat PL jest kanonicznym kluczem; tłumaczenie EN: translateServerMessage w i18n.ts (te same wzorce).
export function ruleMessage(e: StayRuleError, locale: PublicLocale = "pl"): string {
  if (locale === "ru") return e.kind === "min_nights" ? `Минимальный срок проживания — ${e.minNights} ноч.` : `Принимаем бронирования с ${formatMonthDay(e.start, "ru")} по ${formatMonthDay(e.end, "ru")}`;
  if (e.kind === "min_nights") return locale !== "pl" ? `Minimum stay is ${e.minNights} ${e.minNights === 1 ? "night" : "nights"}` : `Minimalny pobyt to ${nightsPl(e.minNights)}`;
  return locale !== "pl"
    ? `We accept bookings in the season from ${formatMonthDay(e.start, "en")} to ${formatMonthDay(e.end, "en")}`
    : `Rezerwacje przyjmujemy w sezonie od ${formatMonthDay(e.start, "pl")} do ${formatMonthDay(e.end, "pl")}`;
}
