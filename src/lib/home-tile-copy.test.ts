import { describe, expect, it } from "vitest";
import { extraLocales, locales } from "@/lib/languages";
import { homeTileKeys, tileText, galleryPhotoPrompt } from "@/lib/home-tile-copy";

describe("lokalizacje kafli apartamentu", () => {
  it("każdy tekst ma odpowiednik we wszystkich dziesięciu językach", () => {
    for (const key of homeTileKeys) for (const locale of locales) {
      expect(tileText(locale, key).trim(), `${locale}: ${key}`).not.toBe("");
    }
  });
  it("dodatkowe języki nie używają angielskiego fallbacku (nazwa kraju może być identyczna)", () => {
    for (const key of homeTileKeys) {
      if (key === "country") continue;
      for (const locale of extraLocales) expect(tileText(locale, key), `${locale}: ${key}`).not.toBe(tileText("en", key));
    }
  });
  it("etykieta nawigacji zdjęcia podstawia wszystkie trzy wartości", () => {
    for (const locale of locales) {
      const label = galleryPhotoPrompt(locale, 2, 18, "©");
      expect(label).toContain("2");
      expect(label).toContain("18");
      expect(label).toContain("©");
      expect(label).not.toMatch(/\{(?:index|total|alt)\}/);
    }
  });
});
