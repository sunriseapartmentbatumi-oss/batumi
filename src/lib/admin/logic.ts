import { z } from "zod";
import type { ReservationStatus } from "@/types/database";

// Dozwolone ręczne zmiany statusu przez admina. Wygasłe/anulowane/zakończone nie wracają do gry (blokada terminu).
const transitions: Record<ReservationStatus, readonly ReservationStatus[]> = {
  pending_payment: ["confirmed", "cancelled"],
  confirmed: ["cancelled", "completed"],
  cancelled: [],
  expired: [],
  completed: [],
};

export function canTransition(from: ReservationStatus, to: ReservationStatus): boolean {
  return transitions[from].includes(to);
}

export function statusTimestampColumn(to: ReservationStatus): "confirmed_at" | "cancelled_at" | "completed_at" | null {
  if (to === "confirmed") return "confirmed_at";
  if (to === "cancelled") return "cancelled_at";
  if (to === "completed") return "completed_at";
  return null;
}

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Podaj datę");

export const loginSchema = z.object({
  email: z.string().trim().email("Niepoprawny e-mail"),
  password: z.string().min(1, "Podaj hasło"),
});

const monthDay = z.string().regex(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, "Podaj datę jako MM-DD");
const maxDay = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const validMonthDay = (v: string) => Number(v.slice(3)) <= maxDay[Number(v.slice(0, 2)) - 1];

// Sezon: oba pola albo żadne; początek ≠ koniec; początek po końcu = sezon przez przełom roku.
export const propertySchema = z
  .object({
    name: z.string().trim().min(1, "Podaj nazwę").max(200),
    minimum_stay_nights: z.coerce.number().int("Podaj liczbę całkowitą").min(1, "Min. 1 noc").max(365, "Maks. 365 nocy").optional(),
    season_start: z.union([monthDay, z.literal("")]).optional(),
    season_end: z.union([monthDay, z.literal("")]).optional(),
  })
  .superRefine((v, ctx) => {
    const a = v.season_start ?? "";
    const b = v.season_end ?? "";
    if (Boolean(a) !== Boolean(b)) ctx.addIssue({ code: "custom", path: ["season_end"], message: "Podaj oba końce sezonu albo żaden" });
    else if (a && b) {
      if (!validMonthDay(a) || !validMonthDay(b)) ctx.addIssue({ code: "custom", path: ["season_start"], message: "Nieprawidłowa data" });
      else if (a === b) ctx.addIssue({ code: "custom", path: ["season_end"], message: "Początek i koniec sezonu muszą się różnić" });
    }
  });
export const amenitySchema = z.object({ name: z.string().trim().min(1, "Podaj nazwę").max(200) });

export const blockSchema = z
  .object({ from: isoDate, to: isoDate, reason: z.string().trim().max(500).optional() })
  .refine((v) => v.to > v.from, { message: "Koniec blokady musi być po początku", path: ["to"] });

export function toDateRange(from: string, to: string): string {
  return `[${from},${to})`;
}

export const reservationStatusSchema = z.enum(["pending_payment", "confirmed", "cancelled", "expired", "completed"]);
export const idSchema = z.string().uuid();

// Hold, który minął, ale nie został jeszcze zapisany jako wygasły (np. przed migracją), liczymy jako wygasły.
export function effectiveStatus(status: ReservationStatus, holdExpiresAt: string | null | undefined, now: Date = new Date()): ReservationStatus {
  if (status === "pending_payment" && holdExpiresAt && Date.parse(holdExpiresAt) <= now.getTime()) return "expired";
  return status;
}
