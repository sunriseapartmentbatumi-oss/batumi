import { describe, expect, it } from "vitest";
import { preferredCurrency } from "./exchange-ui";
import { convertCurrency, currencies, georgiaDay, parseNbgRates } from "./exchange-rates";

const now=new Date("2026-12-30T12:00:00Z");
const base={date:"2026-12-30T00:00:00.000Z",currencies:[
 {code:"PLN",quantity:10,rate:6,validFromDate:"2026-12-30T00:00:00.000Z"},
 {code:"USD",quantity:1,rate:2.5,validFromDate:"2026-12-30T00:00:00.000Z"},
 {code:"RUB",quantity:100,rate:3,validFromDate:"2026-12-30T00:00:00.000Z"},
]};
describe("kantor: oficjalne kursy referencyjne NBG",()=>{
 it("obejmuje dokładnie 13 walut ISO",()=>expect(new Set(currencies.map(c=>c.code)).size).toBe(13));
 it("uwzględnia ilość waluty na którą podano kurs oraz odwrotność",()=>{
   const snapshot=parseNbgRates([base],now)!;
   expect(snapshot.asOf).toBe("2026-12-30");
   expect(snapshot.rates.PLN).toBe(.6);
   expect(convertCurrency(100,"GEL","PLN",snapshot.rates)).toBeCloseTo(166.6667,3);
   expect(convertCurrency(100,"PLN","GEL",snapshot.rates)).toBe(60);
   expect(convertCurrency(100,"GEL","RUB",snapshot.rates)).toBeCloseTo(3333.33333,3);
   expect(convertCurrency(100,"USD","PLN",snapshot.rates)).toBeCloseTo(416.6667,3);
 });
 it("prawidłowo normalizuje kurs NBG za 100 JPY i 10 CNY",()=>{
   const date="2027-01-01T00:00:00.000Z";
   const snapshot=parseNbgRates([{date,currencies:[
     {code:"JPY",quantity:100,rate:1.5897,validFromDate:date},
     {code:"CNY",quantity:10,rate:3.8761,validFromDate:date},
     {code:"NOK",quantity:10,rate:2.5873,validFromDate:date},
   ]}],new Date("2027-01-01T12:00:00Z"))!;
   expect(snapshot.rates.JPY).toBeCloseTo(0.015897,8);
   expect(snapshot.rates.CNY).toBeCloseTo(0.38761,8);
   expect(convertCurrency(100,"JPY","GEL",snapshot.rates)).toBeCloseTo(1.5897,6);
   expect(convertCurrency(10,"CNY","GEL",snapshot.rates)).toBeCloseTo(3.8761,6);
   expect(convertCurrency(100,"GEL","JPY",snapshot.rates)).toBeCloseTo(10000/1.5897,6);
   expect(convertCurrency(100,"GEL","CNY",snapshot.rates)).toBeCloseTo(1000/3.8761,6);
   expect(convertCurrency(1,"JPY","CNY",{})).toBeNull();
   expect(preferredCurrency.ja).toBe("JPY");
   expect(preferredCurrency.zh).toBe("CNY");
   expect(preferredCurrency.nb).toBe("NOK");
   expect(snapshot.rates.NOK).toBeCloseTo(0.25873,8);
   expect(convertCurrency(10,"NOK","GEL",snapshot.rates)).toBeCloseTo(2.5873,6);
   expect(convertCurrency(100,"GEL","NOK",snapshot.rates)).toBeCloseTo(1000/2.5873,6);
 });
 it("nie używa przyszłych, przeterminowanych i uszkodzonych danych",()=>{
   expect(parseNbgRates([{...base,date:"2026-12-31T00:00:00Z"}],now)).toBeNull();
   expect(parseNbgRates([{...base,date:"2026-11-30"}],now)).toBeNull();
   expect(parseNbgRates([{...base,currencies:[{code:"USD",quantity:0,rate:3,validFromDate:"2026-12-30"}]}],now)).toBeNull();
   expect(parseNbgRates([{...base,currencies:[{code:"USD",quantity:1,rate:3,validFromDate:"2026-12-31"}]}],now)).toBeNull();
   expect(convertCurrency(100,"GEL","EUR",{},)).toBeNull();
   expect(convertCurrency(-1,"GEL","PLN",{PLN:1})).toBeNull();
   expect(convertCurrency(1,"GEL","PLN",{PLN:0})).toBeNull();
 });
 it("oblicza datę obowiązującą według czasu Gruzji",()=>expect(georgiaDay(new Date("2026-12-30T21:00:00Z"))).toBe("2026-12-31"));
});
