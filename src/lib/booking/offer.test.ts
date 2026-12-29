import { describe, expect, it } from "vitest";
import { specialOffer, specialOfferSummary } from "@/lib/site";
import { specialOfferQuote, stayPriceText } from "./offer";
import { loadBookingRules } from "./rules-server";
import { canSelectStay } from "@/lib/stay-calendar";
import { bookingSchema } from "./validation";

describe("oferta specjalna D132", () => {
  it("liczy cenę najmu całego apartamentu, nie za gościa", () => {
    expect(specialOfferQuote("2027-01-04", "2027-01-10")).toEqual({ nights: 6, nightlyUsd: 50, totalUsd: 300 });
    expect(stayPriceText("2027-01-04", "2027-01-10", "pl")).toContain("300 USD");
    expect(stayPriceText("2027-01-04", "2027-01-10", "en")).toContain("300 USD");
  });
  it("dopuszcza wyjazd 25 kwietnia, nie przypisuje ceny pobytom przekraczającym datę końcową", () => {
    expect(specialOfferQuote("2027-04-23", "2027-04-25")?.totalUsd).toBe(100);
    expect(specialOfferQuote("2027-04-24", "2027-04-26")).toBeNull();
    expect(specialOfferQuote("2027-07-10", "2027-07-12")).toBeNull();
    expect(stayPriceText("2027-07-10", "2027-07-12", "pl")).not.toContain("USD");
  });
  it("odrzuca 1 noc, złą datę i pobyt przed początkiem oferty", () => {
    expect(specialOfferQuote("2027-01-10", "2027-01-11")).toBeNull();
    expect(specialOfferQuote("2027-02-31", "2027-03-04")).toBeNull();
    expect(specialOfferQuote("2026-12-24", "2026-12-26")).toBeNull();
  });
  it("treści PL/EN są spójne z ceną i datą", () => {
    expect(specialOffer.minimumNights).toBe(2);
    expect(specialOfferSummary("pl")).toContain("50 USD");
    expect(specialOfferSummary("pl")).toContain("25 kwietnia 2027");
    expect(specialOfferSummary("en")).toContain("25 April 2027");
  });
  it("staging bez sezonu pozostaje całoroczny, minimum 2 noce w formularzu i walidacji serwerowej", async () => {
    const rules = await loadBookingRules({ from: () => { throw new Error("no config"); } });
    expect(rules).toEqual({ minNights: 2, seasonStart: null, seasonEnd: null });
    const snapshot = { today: "2026-12-29", ranges: [], rules };
    expect(canSelectStay("2027-07-10", "2027-07-12", snapshot)).toBe(true);
    expect(canSelectStay("2027-01-10", "2027-01-11", snapshot)).toBe(false);
    const base = { first_name: "A", last_name: "B", email: "a@b.pl", phone: "12345", adults: "2", accept_terms: "on", accept_privacy: "on" };
    expect(bookingSchema("2026-12-29", rules).safeParse({ ...base, check_in: "2027-01-10", check_out: "2027-01-11" }).success).toBe(false);
    expect(bookingSchema("2026-12-29", rules).safeParse({ ...base, check_in: "2027-01-10", check_out: "2027-01-12" }).success).toBe(true);
  });
});
