import { BATUMI_TIME_ZONE } from "@/lib/batumi-time";

const DAY_MS = 86_400_000;
const dateFmt = new Intl.DateTimeFormat("en-CA", { timeZone: BATUMI_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" });

/** Data kalendarzowa (YYYY-MM-DD) w strefie Asia/Tbilisi. */
export function tbilisiDate(now: Date): string {
  return dateFmt.format(now);
}

function dayNumber(isoDate: string): number {
  return Date.parse(`${isoDate}T00:00:00Z`) / DAY_MS;
}

/** Czy w Batumi jest dziś ostatni dzień miesiąca (cron nie ma „L”, więc sprawdzamy w kodzie). */
export function isLastDayOfMonth(now: Date): boolean {
  const today = tbilisiDate(now);
  return tbilisiDate(new Date(Date.parse(`${today}T12:00:00Z`) + DAY_MS)).slice(0, 7) !== today.slice(0, 7);
}

/** Miesiąc „YYYY-MM” → [pierwszy dzień, pierwszy dzień następnego miesiąca) jako daty ISO. */
export function monthBounds(month: string): { start: string; end: string; days: number } {
  const [y, m] = month.split("-").map(Number);
  const start = `${month}-01`;
  const end = m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;
  return { start, end, days: dayNumber(end) - dayNumber(start) };
}

/** Początek miesiąca w Batumi (UTC+4, bez zmiany czasu) jako znacznik czasu ISO do filtrowania created_at. */
export function tbilisiInstant(isoDate: string): string {
  return `${isoDate}T00:00:00+04:00`;
}

/**
 * Noce pobytu [check_in, check_out) przypadające w miesiącu: noc zaczynająca się w dniu D należy do miesiąca dnia D.
 * Pobyt przecinający granicę miesiąca liczy się proporcjonalnie (tylko noce w danym miesiącu).
 */
export function nightsInMonth(checkIn: string, checkOut: string, month: string): number {
  const { start, end } = monthBounds(month);
  const from = Math.max(dayNumber(checkIn), dayNumber(start));
  const to = Math.min(dayNumber(checkOut), dayNumber(end));
  return Math.max(0, to - from);
}

export type ReportRow = { status: string; check_in: string; check_out: string; created_at: string };

export type MonthStats = {
  month: string;
  inquiries: number;
  confirmed: number;
  expired: number;
  cancelled: number;
  pending: number;
  occupiedNights: number;
  nightsInMonth: number;
  occupancyPercent: number;
};

/**
 * `created` = zgłoszenia utworzone w miesiącu (statusy bieżące); `stays` = rezerwacje potwierdzone/zakończone
 * z jakąkolwiek nocą w miesiącu (niezależnie od daty utworzenia) – z nich liczone jest obłożenie.
 */
export function computeMonthStats(month: string, created: Pick<ReportRow, "status">[], stays: Pick<ReportRow, "status" | "check_in" | "check_out">[]): MonthStats {
  const count = (statuses: string[]) => created.filter((r) => statuses.includes(r.status)).length;
  const { days } = monthBounds(month);
  const occupiedNights = stays
    .filter((r) => r.status === "confirmed" || r.status === "completed")
    .reduce((sum, r) => sum + nightsInMonth(r.check_in, r.check_out, month), 0);
  return {
    month,
    inquiries: created.length,
    confirmed: count(["confirmed", "completed"]),
    expired: count(["expired"]),
    cancelled: count(["cancelled"]),
    pending: count(["pending_payment"]),
    occupiedNights,
    nightsInMonth: days,
    occupancyPercent: Math.round((occupiedNights / days) * 1000) / 10,
  };
}

export function buildMonthlyStatsEmail(s: MonthStats): { subject: string; text: string } {
  return {
    subject: `Statystyki rezerwacji za ${s.month}`,
    text: [
      `Statystyki rezerwacji – ${s.month} (strefa Asia/Tbilisi)`,
      "",
      `Zapytania (zgłoszenia utworzone w miesiącu): ${s.inquiries}`,
      `– potwierdzone: ${s.confirmed}`,
      `– wygasłe: ${s.expired}`,
      `– anulowane: ${s.cancelled}`,
      `– oczekujące: ${s.pending}`,
      "",
      `Wskaźnik obłożenia: ${s.occupancyPercent}% (${s.occupiedNights} z ${s.nightsInMonth} nocy)`,
      "Definicja: noce potwierdzonych/zakończonych pobytów przypadające w miesiącu ÷ liczba nocy w miesiącu; pobyt przez granicę miesięcy liczony proporcjonalnie.",
      "",
      "Statusy to stan z chwili wysyłki. Wiadomość nie zawiera danych gości.",
    ].join("\n"),
  };
}

export type PendingRow = { reference: string; id: string; check_in: string; check_out: string; hold_expires_at: string };

export function buildPendingDigestEmail(rows: PendingRow[], baseUrl: string): { subject: string; text: string } {
  const hold = new Intl.DateTimeFormat("pl-PL", { timeZone: BATUMI_TIME_ZONE, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const lines = rows.map((r) => `• ${r.reference}: ${r.check_in} → ${r.check_out}, blokada do ${hold.format(new Date(r.hold_expires_at))} (Batumi)\n  ${baseUrl}/admin/rezerwacje/${r.id}`);
  return {
    subject: `Oczekujące rezerwacje: ${rows.length}`,
    text: [`Rezerwacje oczekujące na decyzję (blokada terminu jeszcze trwa): ${rows.length}`, "", ...lines, "", "Wiadomość nie zawiera danych gości."].join("\n"),
  };
}
