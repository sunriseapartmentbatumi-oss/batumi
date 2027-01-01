import { describe, expect, it } from "vitest";
import { batumiDate, canSelectStay, classifyUnavailableRanges, easter, holidaysForYear, isCheckout, monthCells, seasonFor, stayDayStatus, type AvailabilitySnapshot } from "./stay-calendar";
import { holidayCountries, holidayName } from "./holiday-data";
import { DEFAULT_RULES } from "./booking/rules";
import { flightsForDay, flightCheckedForMonth } from "./flight-calendar";
describe("kalendarz pobytu", () => {
  const snapshot: AvailabilitySnapshot = { today: "2026-12-29", ranges:[{check_in:"2027-01-04",check_out:"2027-01-10"}],rules:DEFAULT_RULES };
  it("odczytuje datę Batumi po północy", () => expect(batumiDate(new Date("2026-12-29T21:15:00Z"))).toBe("2026-12-30"));
  it("układa styczeń od poniedziałku, z pełnymi rzędami", () => {
    const cells = monthCells("2027-01-01");
    expect(cells.slice(0,5)).toEqual([null,null,null,null,"2027-01-01"]);
    expect(cells.length % 7).toBe(0);
    expect(cells.filter(Boolean)).toHaveLength(31);
  });
  it("zmienia tło w każdej porze roku", () => expect(["2027-01-01","2027-04-01","2027-07-01","2027-10-01"].map(seasonFor)).toEqual(["winter","spring","summer","autumn"]));
  it("rezerwacja 4–10 stycznia blokuje noce 4–9 i wskazuje wyjazd 10", () => {
    for(let i=4;i<=9;i++) expect(stayDayStatus("2027-01-0"+i,snapshot)).toBe("taken");
    expect(stayDayStatus("2027-01-10",snapshot)).toBe("free");
    expect(isCheckout("2027-01-10",snapshot)).toBe(true);
    expect(canSelectStay("2027-01-02","2027-01-04",snapshot)).toBe(true);
    expect(canSelectStay("2027-01-02","2027-01-05",snapshot)).toBe(false);
    expect(canSelectStay("2027-01-10","2027-01-13",snapshot)).toBe(true);
  });
  it("odróżnia niepotwierdzoną rezerwację, blokuje jej noce i nie blokuje samego wyboru", () => {
    const hold = { check_in:"2027-01-04", check_out:"2027-01-10" };
    const pending = { ...snapshot, ranges: classifyUnavailableRanges([hold], [hold]) };
    expect(stayDayStatus("2027-01-04", pending)).toBe("pending");
    expect(stayDayStatus("2027-01-09", pending)).toBe("pending");
    expect(stayDayStatus("2027-01-10", pending)).toBe("free");
    expect(isCheckout("2027-01-10", pending)).toBe(false);
    expect(canSelectStay("2027-01-02","2027-01-04",pending)).toBe(true);
    expect(canSelectStay("2027-01-02","2027-01-05",pending)).toBe(false);
    expect(canSelectStay("2027-01-10","2027-01-13",pending)).toBe(true);
    const confirmed = { ...snapshot, ranges: classifyUnavailableRanges([hold], []) };
    expect(stayDayStatus("2027-01-04", confirmed)).toBe("taken");
    const expired = { ...snapshot, ranges: classifyUnavailableRanges([], []) };
    expect(stayDayStatus("2027-01-04", expired)).toBe("free");
    expect(canSelectStay("2027-01-04","2027-01-10",expired)).toBe(true);
    expect(expired.ranges).toEqual([]);
  });
  it("nie odblokowuje nakładającej się blokady ani nowej rezerwacji pomiędzy odczytami", () => {
    const hold = { check_in:"2027-01-04", check_out:"2027-01-10" };
    const block = { check_in:"2027-01-06", check_out:"2027-01-08" };
    const overlap = { ...snapshot, ranges: classifyUnavailableRanges([hold, block], [hold]) };
    expect(stayDayStatus("2027-01-04", overlap)).toBe("pending");
    expect(stayDayStatus("2027-01-06", overlap)).toBe("taken");
    expect(stayDayStatus("2027-01-04", { ...snapshot, ranges: classifyUnavailableRanges([hold, hold], [hold]) })).toBe("taken");
    expect(stayDayStatus("2027-01-04", { ...snapshot, ranges: classifyUnavailableRanges([], [hold]) })).toBe("pending");
  });
  it("nie obiecuje dostępności bez połączenia i odrzuca złą datę", () => {
    expect(stayDayStatus("2027-01-04",null)).toBe("unknown");
    expect(canSelectStay("2027-02-31","2027-03-05",snapshot)).toBe(false);
  });
  it("uwzględnia sezon i ostatnią dozwoloną datę wyjazdu", () => {
    const s = {...snapshot,ranges:[],rules:{minNights:2,seasonStart:"10-25",seasonEnd:"05-05"}};
    expect(stayDayStatus("2027-05-05",s)).toBe("off-season");
    expect(canSelectStay("2027-05-03","2027-05-05",s)).toBe(true);
    expect(canSelectStay("2027-05-04","2027-05-06",s)).toBe(false);
  });
  it("oblicza różne Wielkanoce i dni ruchome w 2027", () => {
    expect(easter(2027)).toBe("2027-03-28"); expect(easter(2027,true)).toBe("2027-05-02");
    const h = holidaysForYear(2027);
    expect(h["2027-05-27"][0].pl).toBe("Boże Ciało");
    expect(h["2027-04-30"][0].country).toBe("GE");
    expect(h["2027-01-01"].filter(x=>x.country==="PL"||x.country==="GE").map(x=>x.country)).toEqual(["PL","GE"]);
    expect(h["2027-01-06"].filter(x=>x.country==="PL"||x.country==="GE-admin").map(x=>x.country)).toEqual(["PL","GE-admin"]);
    expect(h["2027-12-24"][0].country).toBe("PL");
    expect(h["2027-05-17"][0].country).toBe("GE");
    expect(Object.values(h).flat().filter(x=>x.country==="PL")).toHaveLength(14);
    expect(Object.values(h).flat().filter(x=>x.country==="GE")).toHaveLength(18);
  });
  it("oznacza święta wszystkich krajów, także ruchome, bez wpływu na dostępność", () => {
    const h=holidaysForYear(2027);
    expect(h["2027-10-12"].some(x=>x.country==="ES")).toBe(true);
    expect(h["2027-05-12"].some(x=>x.country==="IL")).toBe(true);
    expect(h["2027-08-24"].find(x=>x.country==="UA")?.kind).toBe("observance");
    expect(h["2027-05-19"].filter(x=>x.country==="TR")).toHaveLength(2);
    expect(h["2027-11-05"].find(x=>x.country==="RU")?.kind).toBe("observed");
    expect(h["2027-12-27"].some(x=>x.country==="GB")).toBe(true);
    expect(h["2027-02-22"].some(x=>x.country==="SA")).toBe(true);
    expect(h["2027-12-02"].some(x=>x.country==="AE")).toBe(true);
    expect(h["2027-03-09"].find(x=>x.country==="AE")?.kind).toBe("indicative");
    expect(holidaysForYear(2028)["2028-10-12"]).toBeUndefined();
  });
  it("rozróżnia dziewięć ogólnokrajowych i jedenaście regionalnych świąt Niemiec w 2027", () => {
    const h = holidaysForYear(2027);
    const de = Object.values(h).flat().filter(x => x.country === "DE");
    expect(de.filter(x => !x.kind)).toHaveLength(9);
    expect(de.filter(x => x.kind === "regional")).toHaveLength(11);
    expect(h["2027-10-03"].find(x=>x.country==="DE")?.native).toBe("Tag der Deutschen Einheit");
    expect(h["2027-11-17"].find(x=>x.country==="DE")?.kind).toBe("regional");
  });
  it("obejmuje oficjalne święta FR, JP i okresy wolne CN w 2027", () => {
    const h=holidaysForYear(2027);
    const entries=Object.values(h).flat();
    expect(entries.filter(x=>x.country==="FR"&&!x.kind)).toHaveLength(11);
    expect(entries.filter(x=>x.country==="FR"&&x.kind==="regional")).toHaveLength(8);
    expect(entries.filter(x=>x.country==="JP")).toHaveLength(17);
    expect(h["2027-03-22"].find(x=>x.country==="JP")?.kind).toBe("observed");
    expect(entries.filter(x=>x.country==="CN")).toHaveLength(29);
    for(const d of ["2027-02-05","2027-02-13","2027-10-01","2027-10-07"]) {
      expect(h[d].some(x=>x.country==="CN")).toBe(true);
    }
    for(const d of ["2027-01-31","2027-02-14","2027-05-08","2027-09-26","2027-10-09"]) {
      expect(h[d]?.some(x=>x.country==="CN")??false).toBe(false);
    }
    expect(Object.values(holidaysForYear(2028)).flat().some(x=>["FR","JP","CN"].includes(x.country))).toBe(false);
  });
  it("obejmuje 12 norweskich świąt na 11 datach i oba święta 17 maja", () => {
    const days=holidaysForYear(2027);
    const entries=Object.values(days).flat().filter(x=>x.country==="NO");
    expect(holidayCountries).toContain("NO");
    expect(entries).toHaveLength(12);
    expect(Object.keys(days).filter(d=>days[d].some(x=>x.country==="NO"))).toHaveLength(11);
    expect(days["2027-05-17"].filter(x=>x.country==="NO").map(x=>holidayName(x,"nb"))).toEqual(["Grunnlovsdagen", "Andre pinsedag"]);
    expect(Object.values(holidaysForYear(2028)).flat().some(x=>x.country==="NO")).toBe(false);
  });
  it("pełny styczniowy rozkład 2027 odpowiada zweryfikowanym datom", () => {
    const expected: Record<string, number[]> = {
      "W61199 06:10": [2,9,16,23,30],
      "W61199 05:45": [5,7,12,19,26],
      "W67942 07:45": [2,5,9,12,16,19,23,26,30],
      "W61575 12:50": [1,3,4,6,8,10,11,13,15,17,18,20,22,24,25,27,29,31],
      "W61575 08:30": [7,14,21,28],
      "LO723 21:35": [1,2,8,9,15,16,22,23,29,30],
      "LO725 23:00": [3,4,7,10,14,17,18,21,25,31],
    };
    const actual: Record<string, number[]> = {};
    for (let day = 1; day <= 31; day++) {
      for (const f of flightsForDay(`2027-01-${String(day).padStart(2,"0")}`)) {
        (actual[f.number + " " + f.departure] ??= []).push(day);
        expect(Boolean(f.nextDay)).toBe(f.route === "WAW-TBS");
      }
    }
    expect(actual).toEqual(expected);
    expect(Object.values(actual).flat()).toHaveLength(61);
    expect(flightCheckedForMonth("2027-01-01")).toBe("2027-01-01");
    expect(flightCheckedForMonth("2027-02-01")).toBe("2026-12-29");
    expect(flightsForDay("2027-01-01").find(x=>x.route==="WAW-KUT")?.source).toContain("/2027/01");
    expect(flightsForDay("2027-02-01").find(x=>x.route==="WAW-KUT")?.source).toContain("/flightnumber/");
  });
  it("rozkłady uwzględniają wyjątki i lokalne godziny", () => {
    expect(flightsForDay("2027-01-05").find(x=>x.route==="KTW-KUT")?.arrival).toBe("12:10");
    expect(flightsForDay("2027-01-14").some(x=>x.route==="KTW-KUT")).toBe(false);
    expect(flightsForDay("2027-01-04").find(x=>x.route==="WAW-TBS")?.nextDay).toBe(true);
    expect(flightsForDay("2027-03-28").find(x=>x.route==="WRO-KUT")?.arrival).toBe("21:10");
    expect(flightsForDay("2028-01-05")).toEqual([]);
  });
});
