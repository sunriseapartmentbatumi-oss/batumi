import { z } from "zod";

export const currencies = [
  { code:"PLN", country:"PL" }, { code:"EUR", country:"EU" }, { code:"USD", country:"US" },
  { code:"GBP", country:"GB" }, { code:"CHF", country:"CH" }, { code:"UAH", country:"UA" },
  { code:"TRY", country:"TR" }, { code:"RUB", country:"RU" }, { code:"ILS", country:"IL" },
  { code:"AED", country:"AE" }, { code:"JPY", country:"JP" }, { code:"CNY", country:"CN" }, { code:"NOK", country:"NO" },
] as const;
export type CurrencyCode = (typeof currencies)[number]["code"];
export type ConversionCode = CurrencyCode | "GEL";
export const nbgSource = "https://nbg.gov.ge/en/monetary-policy/currency";
export const nbgNotice = "https://nbg.gov.ge/media/news/warning-notice-of-the-national-bank-of-georgia";
export const nbgApi = "https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json/";
const rowSchema = z.object({
  code:z.string().regex(/^[A-Z]{3}$/),
  quantity:z.number().int().positive(),
  rate:z.number().finite().positive(),
  validFromDate:z.string(),
});
const setSchema = z.array(z.object({date:z.string(),currencies:z.array(z.unknown())})).min(1);
export type RateSnapshot = { asOf:string; checkedAt:string; rates:Partial<Record<CurrencyCode,number>> };
function isoDay(value:string) {
  const match=value.match(/^(\d{4}-\d{2}-\d{2})(?:T.*)?$/);
  if (!match) return null;
  const parsed=new Date(match[1]+"T00:00:00Z");
  return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===match[1]?match[1]:null;
}
export function georgiaDay(now=new Date()) {
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tbilisi",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
  return ["year","month","day"].map(type=>parts.find(p=>p.type===type)?.value).join("-");
}
/** NBG podaje wartość quantity jednostek waluty w GEL. Normalizujemy do GEL za jedną jednostkę.
 * Nie używamy notowań jeszcze nieobowiązujących. Nie uzupełniamy braków prognozami. */
export function parseNbgRates(payload:unknown,now=new Date()):RateSnapshot|null {
  const parsed=setSchema.safeParse(payload);
  if(!parsed.success) return null;
  const today=georgiaDay(now);
  const candidates=parsed.data.flatMap(set=>{
    const asOf=isoDay(set.date);
    if(!asOf||asOf>today) return [];
    return [{...set,asOf}];
  }).sort((a,b)=>b.asOf.localeCompare(a.asOf));
  for (const set of candidates) {
    const age=(Date.parse(today)-Date.parse(set.asOf))/86400000;
    if(age>10) continue;
    const rates:RateSnapshot["rates"]={};
    for (const item of set.currencies) {
      const row=rowSchema.safeParse(item);
      if(!row.success) continue;
      const {code,quantity,rate,validFromDate}=row.data;
      if(!currencies.some(c=>c.code===code)) continue;
      const valid=isoDay(validFromDate);
      if(!valid||valid>today||valid>set.asOf) continue;
      const normalized=rate/quantity;
      if(Number.isFinite(normalized)&&normalized>0) rates[code as CurrencyCode]=normalized;
    }
    if(Object.keys(rates).length) return {asOf:set.asOf,checkedAt:now.toISOString(),rates};
  }
  return null;
}
export function convertCurrency(amount:number,from:ConversionCode,to:ConversionCode,rates:RateSnapshot["rates"]):number|null {
  if(!Number.isFinite(amount)||amount<0||amount>1_000_000_000) return null;
  const fromRate=from==="GEL"?1:rates[from];
  const toRate=to==="GEL"?1:rates[to];
  if(typeof fromRate!=="number"||typeof toRate!=="number"||!Number.isFinite(fromRate)||!Number.isFinite(toRate)||fromRate<=0||toRate<=0)return null;
  const result=amount*fromRate/toRate;
  return Number.isFinite(result)?result:null;
}
