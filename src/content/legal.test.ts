import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEGAL, LEGAL_VERSION } from "./legal";

describe("legal drafts", () => {
  for (const locale of ["pl", "en", "ru"] as const) {
    for (const kind of ["terms", "privacy"] as const) {
      it(`${locale}/${kind}: bez banera „projekt”, z sekcjami, bez numerów i bez [DO POTWIERDZENIA]`, () => {
        const doc = LEGAL[locale][kind];
        expect(doc.draftBanner).toBeUndefined();
        expect(doc.sections.length).toBeGreaterThanOrEqual(7);
        const text = JSON.stringify(doc);
        expect(text).not.toMatch(/\+?\d[\d ]{8,}/);
        expect(text).not.toMatch(/DO POTWIERDZENIA|TO BE CONFIRMED|ПОДТВЕРЖДЕНИЕ/);
        const body = doc.sections.flatMap((s) => s.paragraphs).join("\n");
        expect(body.match(/\[[^\]]*\]/g) ?? []).toHaveLength(kind === "terms" ? 1 : 1);
      });
    }
  }

  it("wersja zgód jest jawna i nie jest placeholderem", () => {
    expect(LEGAL_VERSION).toMatch(/^draft-\d{4}-\d{2}-\d{2}$/);
  });

  it("pełna treść w docs/stage-0/pytania_do_wlasciciela.md jest zgodna ze źródłem", () => {
    const docs = readFileSync("docs/stage-0/pytania_do_wlasciciela.md", "utf8");
    for (const locale of ["pl", "en"] as const)
      for (const kind of ["terms", "privacy"] as const)
        for (const s of LEGAL[locale][kind].sections)
          for (const p of s.paragraphs) expect(docs).toContain(p);
  });
});
