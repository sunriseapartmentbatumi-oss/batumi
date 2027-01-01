import { describe, it, expect } from "vitest";
import { nb } from "../content-extra-nb";
import { fr } from "../content-extra-fr";
import { nbUi } from "./ui-nb";
import { nbText } from "./extra-nb";
import { nbHome } from "./home-nb";
import { nbMisc } from "./misc-nb";
import { nbStay } from "./stay-nb";
import { nbErrors } from "./errors-nb";
import { nbVisual } from "./visual-nb";
import { nbGallery } from "./gallery-nb";
import { nbHolidays } from "./holidays-nb";
import { nbInsurance } from "./insurance-nb";
import { nbServer } from "./server-nb";
import { nbReviews } from "./reviews-nb";
import { nbExchange } from "./exchange-nb";
import { nbMobile } from "./mobile-nb";
import { nbLegal } from "./legal-nb";
import { nbLocaleMetadata, nbDynamic, nbHolidayAdditions } from "./additions-nb";
import { nbSource } from "./source-nb";
import { nbInternational } from "./international-nb";

const placeholders = (s: string) => [...s.matchAll(/\{\w+\}/g)].map(m=>m[0]).sort();
function compare(draft: unknown, source: unknown) {
  if (typeof source === "string") {
    expect(typeof draft).toBe("string");
    expect((draft as string).trim().length).toBeGreaterThan(0);
    expect(placeholders(draft as string)).toEqual(placeholders(source));
    return;
  }
  expect(Object.keys(draft as object).sort()).toEqual(Object.keys(source as object).sort());
  for (const [k,v] of Object.entries(source as object)) compare((draft as Record<string,unknown>)[k],v);
}
// Pozostałe mapy NB były porównywane z pośrednimi modułami fr-ja-zh, które zostały włączone do głównych plików
// (struktura porównania do odtworzenia przy integracji NB); tu sprawdzamy, że treść jest niepusta i bez pustych wartości.
function nonEmpty(draft: unknown) {
  if (typeof draft === "string") { expect(draft.trim().length).toBeGreaterThan(0); return; }
  if (draft && typeof draft === "object") for (const v of Object.values(draft)) nonEmpty(v);
}

describe("Bokmål editorial draft — not an active locale", () => {
  it("main content has the same keys, shape and placeholders as FR", () => compare(nb, fr));
  it.each([
    ["UI", nbUi], ["navigation", nbText], ["home", nbHome], ["misc", nbMisc], ["stay", nbStay], ["errors", nbErrors],
    ["visual", nbVisual], ["gallery", nbGallery], ["holidays", nbHolidays], ["insurance", nbInsurance],
    ["server", nbServer], ["reviews", nbReviews], ["exchange", nbExchange], ["mobile", nbMobile],
  ])("%s has no empty values", (_name, draft) => nonEmpty(draft));
  it("preserves policy details and locale conventions", () => {
    expect(nbLegal.retention).toContain("30 dager");
    expect(nbLegal.retention).toContain("24 måneder");
    expect(nbLegal.controller).toContain("{controller}");
    expect(nbMobile.copy.promoTip).toContain("20 GEL");
    expect(Object.keys(nbLegal)).toHaveLength(48);
    expect(Object.keys(nbInternational)).toHaveLength(20);
    expect(Object.keys(nbSource)).toHaveLength(17);
    expect(Object.keys(nbHolidayAdditions)).toHaveLength(31);
    expect(nbLocaleMetadata.intl).toBe("nb-NO");
    expect(nbDynamic.nights(1,"1")).toBe("1 natt");
    expect(nbDynamic.nights(2,"2")).toBe("2 netter");
  });
});
