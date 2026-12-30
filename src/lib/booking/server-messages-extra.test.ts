import { describe, expect, it } from "vitest";
import { extraLocales, locales } from "@/lib/languages";
import { uiEn } from "@/lib/ui-strings";
import { bookingValidationMessages, extraBookingServerMessages } from "./server-messages-extra";
import { ruleMessage, formatMonthDay } from "./rules";
import { formatHold } from "./status";

describe("lokalizacja rezerwacji", () => {
  for (const locale of extraLocales) {
    it(`${locale}: pełny słownik błędów serwera, bez angielskiego fallbacku`, () => {
      const expected = {...uiEn.serverMessages,...bookingValidationMessages.en};
      const actual = extraBookingServerMessages[locale];
      expect(Object.keys(actual).sort()).toEqual(Object.keys(expected).sort());
      for (const [key,en] of Object.entries(expected)) {
        expect(actual[key]).toBeTruthy();
        expect(actual[key]).not.toBe(en);
        expect(actual[key]).not.toBe(key);
      }
    });
  }
  it("minimalny pobyt, sezon i czas Batumi mają lokalne odpowiedniki", () => {
    const min = {kind:"min_nights",minNights:3} as const;
    const season = {kind:"season",start:"10-25",end:"05-05"} as const;
    expect(new Set(locales.map(l=>ruleMessage(min,l))).size).toBe(locales.length);
    expect(new Set(locales.map(l=>ruleMessage(season,l))).size).toBe(locales.length);
    for(const l of locales) {
      expect(formatMonthDay(season.start,l)).not.toBe("");
      expect(formatHold("2027-01-02T10:00:00Z",l)).not.toBe("");
      if(l !== "en") expect(formatHold("2027-01-02T10:00:00Z",l)).not.toContain("Batumi time");
    }
  });
});
