import { describe, it, expect } from "vitest";
import { nb } from "../content-extra-nb";
import { fr } from "../content-extra-fr";
import { nbUi } from "./ui-nb";
import { newLocaleUi } from "../ui-extra-fr-ja-zh";
import { nbText } from "./extra-nb";
import { newLocaleText } from "../extra-translations-fr-ja-zh";
import { nbHome } from "./home-nb";
import { newLocaleHomeTiles } from "../home-tile-copy-fr-ja-zh";
import { nbMisc } from "./misc-nb";
import { newLocaleMisc } from "../misc-fr-ja-zh";
import { nbStay } from "./stay-nb";
import { newLocaleStay } from "../stay-copy-fr-ja-zh";
import { nbErrors } from "./errors-nb";
import { newLocaleErrors } from "../not-found-text-fr-ja-zh";
import { nbVisual } from "./visual-nb";
import { newLocaleVisual } from "../visual-translations-fr-ja-zh";
import { nbGallery } from "./gallery-nb";
import { newLocaleGallery } from "../gallery-extra-fr-ja-zh";
import { nbHolidays } from "./holidays-nb";
import { newLocaleHolidays } from "../holiday-l10n-fr-ja-zh";
import { nbInsurance } from "./insurance-nb";
import { newLocaleInsurance } from "../insurance-copy-fr-ja-zh";
import { nbServer } from "./server-nb";
import { newLocaleBookingMessages } from "../booking/server-messages-fr-ja-zh";
import { nbReviews } from "./reviews-nb";
import { newLocaleReviews } from "../reviews/ui-fr-ja-zh";
import { nbExchange } from "./exchange-nb";
import { newLocaleExchange } from "../exchange-ui-fr-ja-zh";
import { nbMobile } from "./mobile-nb";
import { newLocaleMobileTravel } from "../mobile-travel-fr-ja-zh";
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
const french = (rows: Record<string, readonly string[]>) => Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v[0]]));

describe("Bokmål editorial draft — not an active locale", () => {
  it.each([
    ["content",nb,fr], ["UI",nbUi,french(newLocaleUi)], ["navigation",nbText,french(newLocaleText)],
    ["home",nbHome,french(newLocaleHomeTiles)], ["misc",nbMisc,french(newLocaleMisc)],
    ["stay",nbStay,french(newLocaleStay)], ["errors",nbErrors,french(newLocaleErrors)],
    ["visual",nbVisual,french(newLocaleVisual)], ["gallery",nbGallery,french(newLocaleGallery)],
    ["holidays",nbHolidays,french(newLocaleHolidays)], ["insurance",nbInsurance,french(newLocaleInsurance)],
    ["server",nbServer,newLocaleBookingMessages.fr], ["reviews",nbReviews,newLocaleReviews.fr],
    ["exchange",nbExchange,newLocaleExchange.fr], ["mobile",nbMobile,newLocaleMobileTravel.fr],
  ])("%s has matching keys, shape and placeholders", (_name, draft, source) => compare(draft, source));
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
