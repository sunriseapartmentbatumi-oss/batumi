import { describe,expect,it } from "vitest";
import { getInternationalInfo,legalReviewedOn } from "./international-info";
import { getExchangeUi } from "./exchange-ui";
import { locales } from "./languages";
describe("informacje dla podróżnych",()=>{
 it("obejmują 13 języków, komplet opisów i źródeł",()=>{
  for(const locale of locales){
   const t=getInternationalInfo(locale);
   expect(t.topics).toHaveLength(7);
   expect(Object.values(getExchangeUi(locale)).every(x=>typeof x==="string"&&x.length>0)).toBe(true);
   for(const topic of t.topics){
    expect(topic.title.length).toBeGreaterThan(0);
    expect(topic.body.length).toBeGreaterThan(locale==="ja"||locale==="zh"?30:50);
    expect(topic.sources.every(([,url])=>url.startsWith("https://"))).toBe(true);
   }
   expect(t.topics[0].body).toMatch(/30[ ,]000/);
   expect(t.topics[0].body).toMatch(/10[ ,]000/);
   expect(t.topics[1].body).toContain("200");
  }
  expect(legalReviewedOn).toBe("2026-12-30");
 });
});
