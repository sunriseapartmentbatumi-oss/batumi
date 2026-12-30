import { describe, expect, it } from "vitest";
import { itemsInMonth, layoutWeek } from "./calendar-layout";
import type { CalendarItem } from "./reports";

const r = (from: string, to: string, label = "R"): CalendarItem => ({ kind: "reservation", label, from, to, status: "confirmed" });
// 2026-11-09 to poniedziałek
const W = "2026-11-09";

describe("layoutWeek", () => {
  it("pobyt w obrębie tygodnia: od drugiej połowy przyjazdu do pierwszej połowy wyjazdu", () => {
    const [b] = layoutWeek(W, [r("2026-11-10", "2026-11-13")]);
    expect([b.startCol, b.endCol, b.lane]).toEqual([4, 9, 0]);
    expect(b.continuesBefore || b.continuesAfter).toBe(false);
  });
  it("pobyt zawijający się na kolejny tydzień jest ucięty i oznaczony", () => {
    const [b] = layoutWeek(W, [r("2026-11-14", "2026-11-18")]);
    expect([b.startCol, b.endCol, b.continuesAfter]).toEqual([12, 14, true]);
    const [c] = layoutWeek("2026-11-16", [r("2026-11-14", "2026-11-18")]);
    expect([c.startCol, c.endCol, c.continuesBefore, c.continuesAfter]).toEqual([1, 5, true, false]);
  });
  it("pobyt zaczynający się w poprzednim miesiącu trafia do pierwszego tygodnia siatki", () => {
    const [b] = layoutWeek("2026-10-26", [r("2026-10-30", "2026-11-03")]);
    expect([b.startCol, b.endCol]).toEqual([10, 14]);
    const [c] = layoutWeek("2026-11-02", [r("2026-10-30", "2026-11-03")]);
    expect([c.startCol, c.endCol, c.continuesBefore]).toEqual([1, 3, true]);
  });
  it("rezerwacje back-to-back dzielą dzień wyjazdu/przyjazdu w jednej linii, nakładające się w osobnych", () => {
    const bars = layoutWeek(W, [r("2026-11-09", "2026-11-11", "A"), r("2026-11-11", "2026-11-13", "B"), r("2026-11-10", "2026-11-12", "C")]);
    expect(bars.find((b) => b.item.label === "A")!.lane).toBe(0);
    expect(bars.find((b) => b.item.label === "B")!.lane).toBe(0);
    expect(bars.find((b) => b.item.label === "C")!.lane).toBe(1);
  });
  it("pomija pozycje spoza tygodnia", () => {
    expect(layoutWeek(W, [r("2026-11-16", "2026-11-18"), r("2026-11-01", "2026-11-09")])).toHaveLength(0);
  });
});

describe("itemsInMonth", () => {
  it("obejmuje pobyty przechodzące przez granicę miesiąca", () => {
    const its = [r("2026-10-30", "2026-11-02", "A"), r("2026-11-30", "2026-12-03", "B"), r("2026-12-05", "2026-12-07", "C"), r("2026-10-01", "2026-10-03", "D")];
    expect(itemsInMonth(its, "2026-11").map((i) => i.label)).toEqual(["A", "B"]);
  });
});

import { formatHoldShort, todayInBatumi } from "./calendar-layout";

describe("czas Batumi", () => {
  it("hold przekraczający dobę pokazuje datę i godzinę w UTC+4", () => {
    expect(formatHoldShort("2026-12-04T22:30:00Z")).toBe("05.12, 02:30");
  });
  it("dzisiejszy dzień liczony w strefie Batumi", () => {
    expect(todayInBatumi(new Date("2026-12-04T21:00:00Z"))).toBe("2026-12-05");
  });
});
