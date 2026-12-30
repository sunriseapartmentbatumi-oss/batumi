import { describe, expect, it } from "vitest";
import { getUi } from "@/lib/i18n";

describe("meta description", () => {
  for (const locale of ["pl", "en", "ru"] as const) {
    const m = getUi(locale).meta;
    for (const key of ["siteDescription", "guideDescription", "contactDescription", "bookingDescription", "photosDescription"] as const) {
      it(`${locale}.${key} ma 140–160 znaków`, () => {
        expect(m[key].length).toBeGreaterThanOrEqual(140);
        expect(m[key].length).toBeLessThanOrEqual(160);
      });
    }
  }
});
