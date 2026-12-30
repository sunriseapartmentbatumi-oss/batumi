import { additionalHolidays2027, type Holiday } from "@/lib/holiday-data";
import { addDays, checkRange, isNightBlocked } from "@/lib/booking/range";
import { isIsoDate, type DateRange } from "@/lib/booking/availability";
export { isIsoDate } from "@/lib/booking/availability";
import { checkStayRules, isDateInSeason, type BookingRules } from "@/lib/booking/rules";

export type StayAvailabilityRange = DateRange & { status?: "pending" | "taken" };
export type AvailabilitySnapshot = { today: string; ranges: StayAvailabilityRange[]; rules: BookingRules; statusDetailsAvailable?: boolean };

// Existing RPC is authoritative for blocking. Mark one exact RPC row per active
// pending hold; keep additional identical/overlapping confirmed or manual blocks.
// A new active hold appearing between the queries must be blocked too.
export function classifyUnavailableRanges(ranges: readonly DateRange[], pending: readonly DateRange[]): StayAvailabilityRange[] {
  const remaining = ranges.map(r => ({ ...r, status: "taken" as const }));
  const pendingRanges = pending.map(r => {
    const index = remaining.findIndex(s => s.check_in === r.check_in && s.check_out === r.check_out);
    if (index >= 0) remaining.splice(index, 1);
    return { ...r, status: "pending" as const };
  });
  return [...remaining, ...pendingRanges];
}
export type StaySelection = { checkIn: string; checkOut: string };
export function batumiDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tbilisi", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  return ["year", "month", "day"].map(type => parts.find(p => p.type === type)!.value).join("-");
}
export function monthStart(date: string) { return date.slice(0, 7) + "-01"; }
export function shiftMonth(month: string, delta: number) {
  const d = new Date(month + "T00:00:00Z");
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta, 1)).toISOString().slice(0, 10);
}
export function monthCells(month: string): (string | null)[] {
  const lead = (new Date(month).getUTCDay() + 6) % 7;
  const n = Math.round((Date.parse(shiftMonth(month, 1)) - Date.parse(month)) / 86400000);
  const cells: (string | null)[] = [...Array<null>(lead).fill(null), ...Array.from({ length: n }, (_, i) => addDays(month, i))];
  while (cells.length % 7) cells.push(null);
  return cells;
}
export function seasonFor(month: string) {
  const m = Number(month.slice(5, 7));
  return m <= 2 || m === 12 ? "winter" : m <= 5 ? "spring" : m <= 8 ? "summer" : "autumn";
}
export function canSelectStay(start: string, end: string, snapshot: AvailabilitySnapshot) {
  // Bound untrusted query/selection before looping over nights.
  return isIsoDate(start) && isIsoDate(end) && end <= addDays(start, 366) &&
    checkRange(start, end, snapshot.ranges, snapshot.today).ok && !checkStayRules(start, end, snapshot.rules);
}
export function stayDayStatus(date: string, snapshot: AvailabilitySnapshot | null) {
  if (!snapshot) return "unknown";
  if (date < snapshot.today) return "past";
  if (snapshot.ranges.some(r => r.status !== "pending" && isNightBlocked(date, [r]))) return "taken";
  if (isNightBlocked(date, snapshot.ranges)) return "pending";
  // A checkout day is allowed even if its following night is unavailable.
  if (!isDateInSeason(date, snapshot.rules) || !isDateInSeason(addDays(date, 1), snapshot.rules)) return "off-season";
  return "free";
}
export function isCheckout(date: string, snapshot: AvailabilitySnapshot | null) {
  return Boolean(snapshot?.ranges.some(r => r.status !== "pending" && r.check_out === date));
}

const PL_FIXED = [
  ["01-01", "Nowy Rok", "New Year's Day"], ["01-06", "Trzech Króli", "Epiphany"],
  ["05-01", "Święto Pracy", "Labour Day"], ["05-03", "Święto Konstytucji 3 Maja", "Constitution Day"],
  ["08-15", "Wniebowzięcie NMP", "Assumption Day"], ["11-01", "Wszystkich Świętych", "All Saints' Day"],
  ["11-11", "Święto Niepodległości", "Independence Day"], ["12-24", "Wigilia", "Christmas Eve"],
  ["12-25", "Boże Narodzenie", "Christmas Day"], ["12-26", "Drugi dzień Bożego Narodzenia", "Second Day of Christmas"],
] as const;
const GE_FIXED = [
  ["01-01", "Nowy Rok", "New Year's Day"], ["01-02", "Nowy Rok – drugi dzień", "New Year holiday"],
  ["01-07", "Prawosławne Boże Narodzenie", "Orthodox Christmas"], ["01-19", "Chrzest Pański", "Epiphany"],
  ["03-03", "Dzień Matki", "Mother's Day"], ["03-08", "Dzień Kobiet", "Women's Day"],
  ["04-09", "Dzień jedności narodowej", "National Unity Day"], ["05-09", "Dzień Zwycięstwa", "Victory Day"],
  ["05-12", "Dzień św. Andrzeja i nadziei", "St Andrew's Day and Day of Hope"],
  ["05-17", "Dzień rodziny i szacunku dla rodziców", "Family Purity and Respect for Parents Day"],
  ["05-26", "Dzień Niepodległości", "Independence Day"], ["08-28", "Mariamoba", "Mariamoba"],
  ["10-14", "Mcchetoba", "Mtskhetoba"], ["11-23", "Dzień św. Jerzego", "St George's Day"],
] as const;
// Gregorian computus (Meeus/Jones/Butcher); Orthodox Easter from the Julian computus,
// with the Julian-to-Gregorian offset valid for 1900–2099 (calendar navigation bounded).
export function easter(year: number, orthodox = false): string {
  if (orthodox) {
    const d = (19 * (year % 19) + 15) % 30;
    const e = (2 * (year % 4) + 4 * (year % 7) - d + 34) % 7;
    const n = d + e + 114;
    return addDays(new Date(Date.UTC(year, Math.floor(n / 31) - 1, n % 31 + 1)).toISOString().slice(0, 10), 13);
  }
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, n % 31 + 1)).toISOString().slice(0, 10);
}
export function holidaysForYear(year: number) {
  const map: Record<string, Holiday[]> = {};
  const ru: Record<string, string> = {"New Year's Day": "Новый год", "Epiphany": "Богоявление", "Labour Day": "День труда", "Constitution Day": "День Конституции", "Assumption Day": "Успение Богородицы", "All Saints' Day": "День всех святых", "Independence Day": "День независимости", "Christmas Eve": "Сочельник", "Christmas Day": "Рождество", "Second Day of Christmas": "Второй день Рождества", "New Year holiday": "Второй день Нового года", "Orthodox Christmas": "Православное Рождество", "Mother's Day": "День матери", "Women's Day": "Международный женский день", "National Unity Day": "День национального единства", "Victory Day": "День Победы", "St Andrew's Day and Day of Hope": "День святого Андрея и надежды", "Family Purity and Respect for Parents Day": "День семьи и уважения к родителям", "Mariamoba": "Мариамоба", "Mtskhetoba": "Мцхетоба", "St George's Day": "День святого Георгия", "Georgian public administration day off": "Выходной в госучреждениях Грузии", "Easter Sunday": "Пасха", "Easter Monday": "Пасхальный понедельник", "Pentecost": "Пятидесятница", "Corpus Christi": "Праздник Тела Христова", "Orthodox Good Friday": "Православная Великая пятница", "Orthodox Holy Saturday": "Православная Великая суббота", "Orthodox Easter": "Православная Пасха", "Day of Remembrance": "День поминовения усопших"};
  function add(date: string, country: Holiday["country"], pl: string, en: string) {
    (map[date] ??= []).push({ country, pl, en, ru: ru[en] ?? en });
  }
  for (const [md, pl, en] of PL_FIXED) add(year + "-" + md, "PL", pl, en);
  for (const [md, pl, en] of GE_FIXED) add(year + "-" + md, "GE", pl, en);
  if (year === 2027) for (const day of ["04", "05", "06", "08"]) add("2027-01-" + day, "GE-admin", "Wolne w gruzińskiej administracji", "Georgian public administration day off");
  const pl = easter(year), ge = easter(year, true);
  add(pl, "PL", "Wielkanoc", "Easter Sunday");
  add(addDays(pl, 1), "PL", "Poniedziałek Wielkanocny", "Easter Monday");
  add(addDays(pl, 49), "PL", "Zielone Świątki", "Pentecost");
  add(addDays(pl, 60), "PL", "Boże Ciało", "Corpus Christi");
  add(addDays(ge, -2), "GE", "Prawosławny Wielki Piątek", "Orthodox Good Friday");
  add(addDays(ge, -1), "GE", "Prawosławna Wielka Sobota", "Orthodox Holy Saturday");
  add(ge, "GE", "Prawosławna Wielkanoc", "Orthodox Easter");
  add(addDays(ge, 1), "GE", "Wspomnienie zmarłych", "Day of Remembrance");
  if (year === 2027) for (const [date, entries] of Object.entries(additionalHolidays2027())) (map[date] ??= []).push(...entries);
  return map;
}
