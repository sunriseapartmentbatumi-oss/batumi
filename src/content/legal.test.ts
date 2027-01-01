import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEGAL, LEGAL_VERSION } from "./legal";
import { PRIVACY_CONTROLLER, reviewPrivacy } from "./review-privacy";
import { locales } from "@/lib/languages";

describe("legal drafts", () => {
  for (const locale of locales) {
    for (const kind of ["terms", "privacy"] as const) {
      it(`${locale}/${kind}: bez banera „projekt”, z sekcjami, bez numerów i bez [DO POTWIERDZENIA]`, () => {
        const doc = LEGAL[locale][kind];
        expect(doc.draftBanner).toBeUndefined();
        expect(doc.sections.map(s=>s.paragraphs.length)).toEqual(LEGAL.en[kind].sections.map(s=>s.paragraphs.length));
        if (locale !== "en") expect(doc.title).not.toBe(LEGAL.en[kind].title);
        const text = JSON.stringify(doc);
        expect(text).not.toMatch(/\+?\d[\d ]{8,}/);
        expect(text).not.toMatch(/DO POTWIERDZENIA|TO BE CONFIRMED|ПОДТВЕРЖДЕНИЕ/);
        const body = doc.sections.flatMap((s) => s.paragraphs).join("\n");
        expect(body.match(/\[[^\]]*\]/g) ?? []).toHaveLength(kind === "terms" ? 1 : 0);
      });
    }
  }

  it("retencja i potwierdzony administrator w 13 językach", () => {
    for (const locale of locales) {
      const privacy = LEGAL[locale].privacy;
      expect(privacy.sections[0].paragraphs[0]).toContain(PRIVACY_CONTROLLER);
      expect(privacy.sections[4].paragraphs).toContain(reviewPrivacy[locale].retention);
      expect(reviewPrivacy[locale].retention).toMatch(/30/);
      expect(reviewPrivacy[locale].retention).toMatch(/24/);
    }
    expect(new Set(locales.map(l => reviewPrivacy[l].retention)).size).toBe(locales.length);
  });

  it("wersja zgód jest jawna i nie jest placeholderem", () => {
    expect(LEGAL_VERSION).toMatch(/^draft-\d{4}-\d{2}-\d{2}(\.\d+)?$/);
  });

  it("pełna treść w docs/stage-0/pytania_do_wlasciciela.md jest zgodna ze źródłem", () => {
    const docs = readFileSync("docs/stage-0/pytania_do_wlasciciela.md", "utf8");
    for (const locale of ["pl", "en"] as const)
      for (const kind of ["terms", "privacy"] as const)
        for (const s of LEGAL[locale][kind].sections)
          for (const p of s.paragraphs) expect(docs).toContain(p);
  });
});
