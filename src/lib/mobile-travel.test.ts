import { describe, expect, it } from "vitest";
import { locales } from "./languages";
import { mobileTravelArt, mobileTravelCopy, mobileTravelReviewedOn, mobileTravelSources, magtiPromotions, magtiDataPackages, magtiESimPrice } from "./mobile-travel";

describe("Internet i aplikacje dla podróżnych", () => {
  it("obejmuje wszystkie języki i pięć kroków aktywacji", () => {
    const keys = Object.keys(mobileTravelCopy.pl).sort();
    for (const locale of locales) {
      const t = mobileTravelCopy[locale];
      expect(Object.keys(t).sort()).toEqual(keys);
      expect(t.steps).toHaveLength(5);
      expect(t.steps.every(step => step.length > 30)).toBe(true);
      expect(t.promoTip).toContain("20 GEL");
      expect(t.promoNote).toMatch(/2026/);
      expect(t.promoNote).toMatch(/2027/);
      expect(t.steps.join(" ")).toContain("10 GEL");
    }
  });
  it("lokalizuje opis i podpis ilustracji we wszystkich językach", () => {
    expect(Object.keys(mobileTravelArt).sort()).toEqual([...locales].sort());
    for (const locale of locales) {
      expect(mobileTravelArt[locale].alt.length).toBeGreaterThan(30);
      expect(mobileTravelArt[locale].caption.length).toBeGreaterThan(15);
    }
  });
  it("podaje ceny, które wymagają potwierdzenia, oraz odsyłacze https", () => {
    expect(mobileTravelReviewedOn).toBe("2027-01-01");
    expect(magtiPromotions.find(p => p.key === "weekly")?.price).toBe(10);
    expect(magtiESimPrice).toBe(10);
    expect(magtiDataPackages.map(p => p.price)).toEqual([5, 9, 12, 30]);
    expect(Object.values(mobileTravelSources).every(url => url.startsWith("https://"))).toBe(true);
  });
});
