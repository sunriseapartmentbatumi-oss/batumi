import { describe, expect, it } from "vitest";
import { propertySchema } from "@/lib/admin/logic";
import { bookingSchema } from "./validation";
import { checkStayRules, isDateInSeason, isStayInSeason, normalizeRules, ruleMessage, DEFAULT_RULES } from "./rules";

const wrap = { minNights: 2, seasonStart: "10-25", seasonEnd: "05-05" };
const plain = { minNights: 1, seasonStart: "06-01", seasonEnd: "08-31" };

describe("reguły rezerwacji", () => {
  it("bez sezonu nie ogranicza", () => {
    expect(isStayInSeason("2027-07-01", "2027-07-03", DEFAULT_RULES)).toBe(true);
    expect(isDateInSeason("2027-07-01", DEFAULT_RULES)).toBe(true);
  });
  it("sezon przez przełom roku: granice 25.10 i 5.05", () => {
    expect(isStayInSeason("2026-10-25", "2026-10-27", wrap)).toBe(true);
    expect(isStayInSeason("2026-10-24", "2026-10-26", wrap)).toBe(false);
    expect(isStayInSeason("2026-12-30", "2027-01-03", wrap)).toBe(true);
    expect(isStayInSeason("2027-05-03", "2027-05-05", wrap)).toBe(true); // wyjazd w dniu końca sezonu
    expect(isStayInSeason("2027-05-04", "2027-05-06", wrap)).toBe(false);
    expect(isStayInSeason("2027-05-10", "2027-05-12", wrap)).toBe(false);
    expect(isStayInSeason("2027-03-01", "2027-03-05", wrap)).toBe(true);
  });
  it("pobyt nie może obejmować przerwy między sezonami", () => {
    expect(isStayInSeason("2027-05-01", "2027-11-01", wrap)).toBe(false);
  });
  it("sezon w obrębie roku", () => {
    expect(isStayInSeason("2027-06-01", "2027-06-04", plain)).toBe(true);
    expect(isStayInSeason("2027-08-30", "2027-09-01", plain)).toBe(false);
    expect(isDateInSeason("2027-12-01", plain)).toBe(false);
  });
  it("min. noce i sezon: komunikaty PL/EN", () => {
    const e = checkStayRules("2026-11-01", "2026-11-02", wrap)!;
    expect(ruleMessage(e)).toBe("Minimalny pobyt to 2 noce");
    expect(ruleMessage(e, "en")).toBe("Minimum stay is 2 nights");
    const s = checkStayRules("2027-06-01", "2027-06-05", wrap)!;
    expect(ruleMessage(s)).toBe("Rezerwacje przyjmujemy w sezonie od 25.10 do 5.05");
    expect(ruleMessage(s, "en")).toContain("from 25 Oct to 5 May");
    expect(checkStayRules("2026-11-01", "2026-11-04", wrap)).toBeNull();
  });
  it("normalizuje błędne dane do wartości neutralnych", () => {
    expect(normalizeRules(null)).toEqual(DEFAULT_RULES);
    expect(normalizeRules({ minimum_stay_nights: 0, season_start: "13-01", season_end: "05-05" })).toEqual(DEFAULT_RULES);
    expect(normalizeRules({ minimum_stay_nights: 3, season_start: "10-25", season_end: "10-25" }).seasonStart).toBeNull();
    expect(normalizeRules({ minimum_stay_nights: 3, season_start: "10-25", season_end: "05-05" })).toEqual({ minNights: 3, seasonStart: "10-25", seasonEnd: "05-05" });
  });
  it("bookingSchema egzekwuje sezon po stronie serwera", () => {
    const base = { first_name: "A", last_name: "B", email: "a@b.pl", phone: "12345", adults: "2", accept_terms: "on", accept_privacy: "on" };
    const r = bookingSchema("2026-01-01", wrap).safeParse({ ...base, check_in: "2027-06-01", check_out: "2027-06-05" });
    expect(r.success).toBe(false);
    expect(bookingSchema("2026-01-01", wrap).safeParse({ ...base, check_in: "2027-01-10", check_out: "2027-01-12" }).success).toBe(true);
  });
  it("walidacja admina: oba końce sezonu, różne, min. 1 noc", () => {
    expect(propertySchema.safeParse({ name: "P", minimum_stay_nights: "2", season_start: "10-25", season_end: "05-05" }).success).toBe(true);
    expect(propertySchema.safeParse({ name: "P", season_start: "", season_end: "" }).success).toBe(true);
    expect(propertySchema.safeParse({ name: "P", season_start: "10-25", season_end: "" }).success).toBe(false);
    expect(propertySchema.safeParse({ name: "P", season_start: "10-25", season_end: "10-25" }).success).toBe(false);
    expect(propertySchema.safeParse({ name: "P", season_start: "02-31", season_end: "05-05" }).success).toBe(false);
    expect(propertySchema.safeParse({ name: "P", minimum_stay_nights: "0" }).success).toBe(false);
  });
});
