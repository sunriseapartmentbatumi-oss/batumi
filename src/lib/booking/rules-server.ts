import { DEFAULT_RULES, normalizeRules, type BookingRules } from "./rules";
import { specialOffer } from "@/lib/site";

// D132: publiczne formularze nie przyjmują pobytów krótszych niż 2 noce.
// Zachowujemy istniejące blokady, sezon i ewentualne bardziej restrykcyjne minimum z bazy.
function withPublishedMinimum(rules: BookingRules): BookingRules {
  return { ...rules, minNights: Math.max(rules.minNights, specialOffer.minimumNights) };
}

type Db = { from: (t: string) => unknown };
type Q = { select: (c: string) => { order: (c: string) => { limit: (n: number) => { maybeSingle: () => Promise<{ data: unknown; error: unknown }> } } } };

// Czyta konfigurację apartamentu. Przed zastosowaniem migracji brakuje kolumn sezonu – wtedy
// czytamy samo minimum noclegów, a przy dalszym błędzie wracamy do wartości neutralnych.
export async function loadBookingRules(db: Db): Promise<BookingRules> {
  for (const cols of ["minimum_stay_nights,season_start,season_end", "minimum_stay_nights"]) {
    try {
      const { data, error } = await (db.from("properties") as Q).select(cols).order("created_at").limit(1).maybeSingle();
      if (!error) return withPublishedMinimum(normalizeRules(data as Parameters<typeof normalizeRules>[0]));
    } catch {
      return withPublishedMinimum(DEFAULT_RULES);
    }
  }
  return withPublishedMinimum(DEFAULT_RULES);
}
