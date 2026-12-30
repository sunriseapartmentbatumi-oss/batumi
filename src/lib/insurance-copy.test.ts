import { describe, expect, it } from "vitest";
import { insuranceCopy, localizedInsuranceText, localizedPlanName } from "./insurance-copy";
import { locales } from "./languages";
import { getInternationalInfo } from "./international-info";

describe("ubezpieczenia i odnośniki międzynarodowe", () => {
  it("ma komplet lokalnych tekstów bez pustych wpisów we wszystkich 10 językach", () => {
    for (const [key, translations] of Object.entries(insuranceCopy)) {
      expect(translations).toHaveLength(locales.length);
      expect(translations.every(value => value.trim().length > 0), key).toBe(true);
    }
    const headings = locales.map(locale => localizedInsuranceText(locale, "insuranceTitle"));
    expect(new Set(headings).size).toBe(locales.length);
    for (const locale of locales) {
      expect(localizedInsuranceText(locale, "entryIntro")).toContain("2026");
      expect(localizedInsuranceText(locale, "illustrativeTrip")).toContain("2027");
      const action = localizedInsuranceText(locale, "openCalculator", { name: "Allianz" });
      expect(action).toContain("Allianz");
      expect(action).not.toContain("{name}");
      expect(localizedInsuranceText(locale, "rotation", {name: "Generali", rotation: localizedInsuranceText(locale, "pause")})).not.toMatch(/\{\w+\}/);
      expect(localizedPlanName(locale, "Oszczędny")).toContain("Oszczędny");
    }
  });

  it("tłumaczy opisy źródeł bez zmieniania adresów", () => {
    const original = getInternationalInfo("en");
    for (const locale of locales) {
      const current = getInternationalInfo(locale);
      current.topics.forEach((topic, index) => {
        expect(topic.sources.map(([, url]) => url)).toEqual(original.topics[index].sources.map(([, url]) => url));
        expect(topic.sources.every(([label]) => label.trim().length > 0)).toBe(true);
      });
      expect(current.emergencySource[1]).toEqual(original.emergencySource[1]);
    }
    expect(getInternationalInfo("de").topics[0].sources[0][0]).not.toBe(original.topics[0].sources[0][0]);
  });
});
