import { describe, expect, it } from "vitest";
import { nb } from "../content-extra-nb";
import { fr } from "../content-extra-fr";
import { extraText, type ExtraText } from "../extra-translations";
import { getContent, getUi, routePath, translateServerMessage } from "../i18n";
import { homeTileKeys, tileText } from "../home-tile-copy";
import { stayText } from "../stay-copy";
import { insuranceCopy } from "../insurance-copy";
import { getInternationalInfo } from "../international-info";
import { getExchangeUi, preferredCurrency } from "../exchange-ui";
import { getExtraPhotoAlt, getExtraRoom, roomPlanLabel } from "../gallery-extra";
import { translatedHolidayName } from "../holiday-l10n";
import { notFoundText } from "../not-found-text";
import { getReviewUi } from "../reviews/ui";
import { mobileTravelCopy, mobileTravelArt } from "../mobile-travel";
import { LEGAL } from "../../content/legal";
import { nbText } from "./extra-nb";
import { nbHome } from "./home-nb";
import { nbStay } from "./stay-nb";
import { nbInsurance } from "./insurance-nb";
import { nbGallery } from "./gallery-nb";
import { nbHolidays } from "./holidays-nb";
import { nbHolidayAdditions } from "./additions-nb";
import { nbErrors } from "./errors-nb";
import { nbServer } from "./server-nb";
import { nbReviews } from "./reviews-nb";
import { nbExchange } from "./exchange-nb";
import { nbMobile } from "./mobile-nb";
import { nbLegal } from "./legal-nb";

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

describe("Bokmål — zintegrowane mapy i treści", () => {
  it("struktura tekstów, ścieżka i ustawienia regionalne", () => {
    compare(nb, fr);
    expect(routePath("home","nb")).toBe("/nb");
    expect(getUi("nb").intlLocale).toBe("nb-NO");
    expect(getUi("nb").form.nights(1)).toBe("1 natt");
    expect(getUi("nb").form.nights(2)).toBe("2 netter");
    expect(getContent("nb").hero.text).not.toBe(getContent("en").hero.text);
  });
  it("pełna nawigacja, kafle i rezerwacje", () => {
    for(const [k,v] of Object.entries(nbText)) expect(extraText("nb",k as ExtraText,"")).toBe(v);
    for(const k of homeTileKeys) expect(tileText("nb",k)).toBe(nbHome[k]);
    for(const [k,v] of Object.entries(nbStay)) expect(stayText("nb","PL",k as Parameters<typeof stayText>[2],"RU")).toBe(v);
    for(const [k,v] of Object.entries(nbServer)) expect(translateServerMessage(k,"nb")).toBe(v);
  });
  it("ubezpieczenia i wszystkie komunikaty", () => {
    for(const [k,v] of Object.entries(insuranceCopy)) expect(v[13]).toBe(nbInsurance[k as keyof typeof nbInsurance]);
    expect(notFoundText.nb).toEqual(nbErrors);
    expect(getReviewUi("nb")).toEqual(nbReviews);
    expect(mobileTravelCopy.nb).toEqual(nbMobile.copy);
    expect(mobileTravelArt.nb).toEqual(nbMobile.art);
    expect(getInternationalInfo("nb").topics).toHaveLength(7);
    expect(preferredCurrency.nb).toBe("NOK");
    expect(getExchangeUi("nb")).toEqual(nbExchange);
    expect(LEGAL.nb.privacy.sections[4].paragraphs).toContain(nbLegal.retention);
  });
  it("galeria i etykiety świąt", () => {
    for(const [file,text] of Object.entries(nbGallery)) if(file.endsWith(".jpg")) expect(getExtraPhotoAlt("nb",file)).toBe(text);
    expect(getExtraRoom("nb","sypialnia")?.name).toBe(nbGallery["sypialnia.name"]);
    expect(roomPlanLabel("nb","balkon","")).toBe(nbGallery["balkon.plan"]);
    const regionNames = new Set([
      ...Object.keys(nbHolidays).slice(Object.keys(nbHolidays).indexOf("Augsburg")),
      ...Object.keys(nbHolidayAdditions).slice(Object.keys(nbHolidayAdditions).indexOf("selected municipalities in Alsace-Moselle")),
    ]);
    for(const [name,text] of Object.entries({...nbHolidays,...nbHolidayAdditions})) {
      if (regionNames.has(name)) expect(translatedHolidayName("Good Friday ("+name+")","nb")).toBe("Langfredag ("+text+")");
      else expect(translatedHolidayName(name,"nb")).toBe(text);
    }
  });
});
