import { describe, expect, it } from "vitest";
import { getExtraContent } from "@/lib/content-extra";
import { contentEn } from "@/lib/content-en";
import { extraLocales } from "@/lib/languages";
import { apartmentArea, stayHours } from "@/lib/site";

// Check every display-text leaf, not just translated section headings.
function compareLocalized(base: unknown, localized: unknown, path = ""): void {
  if (typeof base === "string") {
    expect(typeof localized, path).toBe("string");
    const text = localized as string;
    expect(text.trim(), path).not.toBe("");
    expect(text, path).not.toMatch(/\{(?:area|balcony|in|out|offer|ask)\}/);
    if (/\.(?:id|image|source)$/.test(path)) {
      expect(text, path).toBe(base);
    } else {
      expect(text, path).not.toBe(base);
    }
    return;
  }
  if (Array.isArray(base)) {
    expect(Array.isArray(localized), path).toBe(true);
    const list = localized as unknown[];
    expect(list.length, path).toBe(base.length);
    base.forEach((value, i) => compareLocalized(value, list[i], `${path}.${i}`));
    return;
  }
  if (base && typeof base === "object") {
    expect(localized && Object.keys(localized as object).sort(), path).toEqual(Object.keys(base).sort());
    for (const [key, value] of Object.entries(base)) {
      compareLocalized(value, (localized as Record<string, unknown>)[key], `${path}.${key}`);
    }
  }
}

describe("pełna treść dziesięciu dodatkowych języków", () => {
  for (const locale of extraLocales) {
    it(`${locale}: pełne sekcje, brak angielskiej kopii i zachowane dane źródłowe`, () => {
      const c = getExtraContent(locale);
      compareLocalized(contentEn, c);
      expect(c.hero.text).toContain(String(apartmentArea.interiorM2));
      expect(c.hero.text).toContain(String(apartmentArea.balconyM2));
      expect(c.arrivalNote).toContain(stayHours.checkIn);
      expect(c.arrivalNote).toContain(stayHours.checkOut);
      expect(c.faq.items[6].answer).toContain("48");
      expect(c.directions.sections[0].paragraphs[2]).toContain("150 GEL");
      expect(c.rules.sections[1].paragraphs[0]).toBe(c.arrivalNote);
    });
  }
});
