import { describe, expect, it } from "vitest";
import { locales, languageInfo } from "./languages";
import { visualText, lunarName, mealName, weatherName, windName } from "./visual-translations";
import { weatherLabels } from "./weather-art";
import { mealLabels } from "./batumi-time";
import { getHeroArt } from "./hero-art";
import { holidaysForYear } from "./stay-calendar";
import { holidayName } from "./holiday-data";
import { stayPriceText } from "./booking/offer";
import { specialOffer, specialOfferSummary } from "./site";
import { minimumStay, flightCount, seasonName } from "./stay-copy";

describe("complete localization of visual tiles and calendar", () => {
  it.each(locales)("contains translated UI, weather labels and captions for %s", locale => {
    expect(visualText(locale,"time")).toBeTruthy();
    expect(visualText(locale,"pausePlan")).toBeTruthy();
    expect(visualText(locale,"playPlan")).toBeTruthy();
    expect(visualText(locale,"pausePlan")).not.toBe(visualText(locale,"playPlan"));
    for (const phase of Array.from({length:8},(_,i)=>i)) expect(lunarName(locale,phase)).toBeTruthy();
    for (const meal of Object.keys(mealLabels) as (keyof typeof mealLabels)[]) expect(mealName(locale,meal)).toBeTruthy();
    for (const condition of Object.keys(weatherLabels) as (keyof typeof weatherLabels)[]) {
      expect(weatherName(locale,condition)).toBeTruthy();
      expect(weatherName(locale,condition,true)).toBeTruthy();
    }
    for (const direction of [0,45,90,135,180,225,270,315]) expect(windName(locale,direction)).not.toContain("{direction}");
    expect(getHeroArt(locale).every(slide=>slide.alt.length>0)).toBe(true);
    if(locale!=="en") {
      expect(visualText(locale,"time")).not.toBe(visualText("en","time"));
      expect(visualText(locale,"pausePlan")).not.toBe(visualText("en","pausePlan"));
      expect(visualText(locale,"playPlan")).not.toBe(visualText("en","playPlan"));
      expect(getHeroArt(locale).map(slide=>slide.alt)).not.toEqual(getHeroArt("en").map(slide=>slide.alt));
    }
  });
  it.each(locales)("covers every 2027 holiday and qualifiers without missing keys in %s", locale => {
    const holidays=Object.values(holidaysForYear(2027)).flat();
    expect(holidays.length).toBeGreaterThan(100);
    for(const holiday of holidays) {
      expect(holidayName(holiday,locale)).not.toContain("undefined");
      expect(holidayName(holiday,locale).length).toBeGreaterThan(0);
    }
  });
  it.each(locales)("preserves offer price, checkout date, and night counts in %s", locale => {
    const date=new Intl.DateTimeFormat(languageInfo[locale].intl,{ day:"numeric",month:"long",year:"numeric",timeZone:"UTC" }).format(new Date(specialOffer.checkOutBy));
    expect(specialOfferSummary(locale)).toContain(date);
    expect(specialOfferSummary(locale)).toContain("50 USD");
    expect(stayPriceText("2027-01-04","2027-01-10",locale)).toContain("300 USD");
    expect(flightCount(locale,23)).toContain("23");
    expect(minimumStay(locale,2)).toContain("2");
    expect(seasonName(locale,"winter")).toBeTruthy();
  });
});
