// Strefa panelu admina: Asia/Tbilisi (ta sama co etykiety holdu w kalendarzu i diagnostyce).
export const ADMIN_TIME_ZONE = "Asia/Tbilisi";

const dateTime = new Intl.DateTimeFormat("sv-SE", {
  timeZone: ADMIN_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
const dateOnly = new Intl.DateTimeFormat("sv-SE", { timeZone: ADMIN_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" });

function parse(value: string | null | undefined): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** „YYYY-MM-DD HH:mm” w strefie admina; brak lub błędna wartość → „—”. */
export function formatDateTime(value: string | null | undefined): string {
  const d = parse(value);
  return d ? dateTime.format(d).replace(/\u00a0/g, " ") : "—";
}

/** „YYYY-MM-DD” w strefie admina; brak lub błędna wartość → „—”. */
export function formatDate(value: string | null | undefined): string {
  const d = parse(value);
  return d ? dateOnly.format(d) : "—";
}
