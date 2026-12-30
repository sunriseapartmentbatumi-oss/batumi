import { isAvailable, isIsoDate, nightsBetween, type DateRange } from "./availability";

export const GUEST_LIMITS = { adultsOnly: 3, adultsWithChildren: 2, maxChildren: 2 } as const;

export function addDays(iso: string, days: number): string {
  return new Date(Date.parse(iso) + days * 86_400_000).toISOString().slice(0, 10);
}

// Noc "date" jest zajęta, gdy mieści się w [check_in, check_out) któregoś zakresu.
export function isNightBlocked(date: string, ranges: readonly DateRange[]): boolean {
  return ranges.some((r) => r.check_in <= date && date < r.check_out);
}

export type RangeCheck = { ok: true; nights: number } | { ok: false; reason: "order" | "past" | "conflict" };

// Sprawdza nakładanie przedziałów bez iterowania po każdej nocy; wyjazd może być przyjazdem kolejnego gościa.
export function checkRange(checkIn: string, checkOut: string, ranges: readonly DateRange[], today: string): RangeCheck {
  if (checkIn < today) return { ok: false, reason: "past" };
  if (!isIsoDate(checkIn) || !isIsoDate(checkOut) || checkOut <= checkIn) return { ok: false, reason: "order" };
  const nights = nightsBetween(checkIn, checkOut);
  if (!isAvailable({ check_in: checkIn, check_out: checkOut }, ranges)) return { ok: false, reason: "conflict" };
  return { ok: true, nights };
}

// 3 dorosłych albo (1–2 dorosłych z maks. 2 dzieci).
export function guestsAllowed(adults: number, children: number): boolean {
  if (!Number.isInteger(adults) || !Number.isInteger(children) || adults < 1 || children < 0) return false;
  if (children === 0) return adults <= GUEST_LIMITS.adultsOnly;
  return adults <= GUEST_LIMITS.adultsWithChildren && children <= GUEST_LIMITS.maxChildren;
}

export function canAddGuest(kind: "adults" | "children", adults: number, children: number): boolean {
  return kind === "adults" ? guestsAllowed(adults + 1, children) : guestsAllowed(adults, children + 1);
}
