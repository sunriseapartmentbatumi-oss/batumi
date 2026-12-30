import { z } from "zod";
import { guestsAllowed } from "./range";
import { isIsoDate } from "./availability";
import { checkStayRules, ruleMessage, DEFAULT_RULES, type BookingRules } from "./rules";

const isoDate = z.string({ error: "Podaj datę" }).refine(isIsoDate, "Podaj datę");

export function bookingSchema(today: string, rules: BookingRules | number = DEFAULT_RULES) {
  const r: BookingRules = typeof rules === "number" ? { ...DEFAULT_RULES, minNights: rules } : rules;
  return z
    .object({
      check_in: isoDate,
      check_out: isoDate,
      adults: z.coerce.number({ error: "Niepoprawna liczba gości" }).int("Niepoprawna liczba gości").min(1, "Min. 1 osoba dorosła").max(20, "Niepoprawna liczba gości"),
      children: z.coerce.number({ error: "Niepoprawna liczba gości" }).int("Niepoprawna liczba gości").min(0, "Niepoprawna liczba gości").max(20, "Niepoprawna liczba gości").default(0),
      first_name: z.string({ error: "Podaj imię" }).trim().min(1, "Podaj imię").max(100, "Wartość jest za długa"),
      last_name: z.string({ error: "Podaj nazwisko" }).trim().min(1, "Podaj nazwisko").max(100, "Wartość jest za długa"),
      email: z.string({ error: "Niepoprawny e-mail" }).trim().email("Niepoprawny e-mail").max(200, "Wartość jest za długa"),
      phone: z.string({ error: "Podaj telefon" }).trim().min(5, "Podaj telefon").max(40, "Wartość jest za długa"),
      message: z.string({ error: "Wartość jest niepoprawna" }).trim().max(2000, "Wartość jest za długa").optional(),
      accept_terms: z.literal("on", "Wymagana zgoda"),
      accept_privacy: z.literal("on", "Wymagana zgoda"),
    })
    .superRefine((v, ctx) => {
      if (!guestsAllowed(v.adults, v.children))
        ctx.addIssue({ code: "custom", path: ["adults"], message: "Apartament: 3 dorosłych albo 2 dorosłych z 2 dzieci" });
      if (v.check_in < today) ctx.addIssue({ code: "custom", path: ["check_in"], message: "Data w przeszłości" });
      if (v.check_out <= v.check_in) ctx.addIssue({ code: "custom", path: ["check_out"], message: "Wyjazd musi być po przyjeździe" });
      else {
        const e = checkStayRules(v.check_in, v.check_out, r);
        if (e) ctx.addIssue({ code: "custom", path: ["check_out"], message: ruleMessage(e) });
      }
    });
}

export function makeReference(random: () => number = Math.random): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 8; i++) s += alphabet[Math.floor(random() * alphabet.length)];
  return `BAT-${s}`;
}
