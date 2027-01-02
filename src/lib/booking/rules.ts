import { languageInfo, type Locale as PublicLocale } from "@/lib/languages";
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
  if (locale === "pl") return `${d}.${String(m).padStart(2, "0")}`;
  if (locale === "en") return `${d} ${MONTHS_EN[m - 1]}`;
  return new Intl.DateTimeFormat(languageInfo[locale].intl,{day:"numeric",month:"short",calendar:"gregory",timeZone:"UTC"}).format(new Date(Date.UTC(2024,m-1,d)));
}

function nightsPl(n: number): string {
  return n === 1 ? "1 noc" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? `${n} noce` : `${n} nocy`;
}

// Komunikat PL jest kanonicznym kluczem; akcje serwerowe tłumaczą te same wzorce.
const slavic = (n: number, one: string, few: string, many: string) =>
  n % 100 >= 11 && n % 100 <= 14 ? many : n % 10 === 1 ? one : n % 10 >= 2 && n % 10 <= 4 ? few : many;

export function ruleMessage(e: StayRuleError, locale: PublicLocale = "pl"): string {
  if (e.kind === "min_nights") {
    const n = e.minNights;
    const min: Record<PublicLocale,string> = {
      pl: `Minimalny pobyt to ${nightsPl(n)}`,
      en: `Minimum stay is ${n} ${n === 1 ? "night" : "nights"}`,
      ru: `Минимальный срок проживания — ${n} ${slavic(n,"ночь","ночи","ночей")}`,
      uk: `Мінімальний строк проживання — ${n} ${slavic(n,"ніч","ночі","ночей")}`,
      ka: `მინიმალური განთავსების ვადაა ${n} ღამე`,
      es: `La estancia mínima es de ${n} ${n === 1 ? "noche" : "noches"}`,
      tr: `Asgari konaklama süresi ${n} gece`,
      ar: `الحد الأدنى للإقامة: ${n === 1 ? "ليلة واحدة" : n === 2 ? "ليلتان" : `${n} ${n >= 3 && n <= 10 ? "ليالٍ" : "ليلة"}`}`,
      he: `משך השהייה המזערי: ${n === 1 ? "לילה אחד" : `${n} לילות`}`,
      fr: `Séjour minimum : ${n} ${n === 1 ? "nuit" : "nuits"}`,
      ja: `最低宿泊日数は${n}泊です`,
      zh: `最少入住${n}晚`,
      nb: `Minste opphold: ${n} ${n === 1 ? "natt" : "netter"}`,
      de: `Mindestaufenthalt: ${n} ${n === 1 ? "Nacht" : "Nächte"}`,
    };
    return min[locale];
  }
  const a = formatMonthDay(e.start,locale), b = formatMonthDay(e.end,locale);
  const season: Record<PublicLocale,string> = {
    pl: `Rezerwacje przyjmujemy w sezonie od ${a} do ${b}`,
    en: `We accept bookings in the season from ${a} to ${b}`,
    ru: `Принимаем бронирования с ${a} по ${b}`,
    uk: `Приймаємо бронювання в сезон з ${a} до ${b}`,
    ka: `ჯავშნებს ვიღებთ სეზონზე ${a}-დან ${b}-მდე`,
    es: `Aceptamos reservas en la temporada del ${a} al ${b}`,
    tr: `Rezervasyonları ${a} – ${b} sezonunda kabul ediyoruz`,
    ar: `نقبل الحجوزات في الموسم من ${a} إلى ${b}`,
    he: `אנחנו מקבלים הזמנות בעונה שבין ${a} ל-${b}`,
    fr: `Nous acceptons les réservations pour la saison du ${a} au ${b}`,
    ja: `予約受付期間は${a}から${b}までです`,
    zh: `预订开放季为${a}至${b}`,
    nb: `Vi tar imot bestillinger for sesongen fra ${a} til ${b}`,
    de: `Wir nehmen Buchungen in der Saison vom ${a} bis zum ${b} an`,
  };
  return season[locale];
}
