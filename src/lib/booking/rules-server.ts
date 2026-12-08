import { DEFAULT_RULES, normalizeRules, type BookingRules } from "./rules";

type Db = { from: (t: string) => unknown };
type Q = { select: (c: string) => { order: (c: string) => { limit: (n: number) => { maybeSingle: () => Promise<{ data: unknown; error: unknown }> } } } };

// Czyta konfigurację apartamentu. Przed zastosowaniem migracji brakuje kolumn sezonu – wtedy
// czytamy samo minimum noclegów, a przy dalszym błędzie wracamy do wartości neutralnych.
export async function loadBookingRules(db: Db): Promise<BookingRules> {
  for (const cols of ["minimum_stay_nights,season_start,season_end", "minimum_stay_nights"]) {
    try {
      const { data, error } = await (db.from("properties") as Q).select(cols).order("created_at").limit(1).maybeSingle();
      if (!error) return normalizeRules(data as Parameters<typeof normalizeRules>[0]);
    } catch {
      return DEFAULT_RULES;
    }
  }
  return DEFAULT_RULES;
}
