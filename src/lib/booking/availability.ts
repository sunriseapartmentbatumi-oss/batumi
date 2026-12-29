export type DateRange = { check_in: string; check_out: string };

// Zakresy [check_in, check_out): dotykające się dni (check-out = check-in) są dozwolone.
export function rangesOverlap(a: DateRange, b: DateRange): boolean {
  return a.check_in < b.check_out && b.check_in < a.check_out;
}

export function isAvailable(requested: DateRange, unavailable: readonly DateRange[]): boolean {
  return !unavailable.some((r) => rangesOverlap(requested, r));
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000);
}

/** Rygorystyczna data kalendarzowa; Date.parse sam normalizuje np. 31 lutego. */
export function isIsoDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

/** null oznacza brak wiarygodnego odczytu, [] — poprawny pusty kalendarz. */
export function parseDateRanges(data: unknown): DateRange[] | null {
  if (!Array.isArray(data)) return null;
  const ranges: DateRange[] = [];
  for (const row of data) {
    if (!row || typeof row !== "object" || !isIsoDate(row.check_in) || !isIsoDate(row.check_out) || row.check_in >= row.check_out) return null;
    // Rzutowanie wyłącznie na daty, także gdy RPC zwróci dodatkowe pola.
    ranges.push({ check_in: row.check_in, check_out: row.check_out });
  }
  return ranges;
}
