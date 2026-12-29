import { describe, expect, it } from "vitest";
import { mealPeriod, moonIlluminationPolygon } from "./batumi-time";

describe("Batumi time-of-day illustrations", () => {
  it.each([
    ["2026-12-29T01:59:59Z", "night"],
    ["2026-12-29T02:00:00Z", "breakfast"],
    ["2026-12-29T06:59:59Z", "breakfast"],
    ["2026-12-29T07:00:00Z", "lunch"],
    ["2026-12-29T09:59:59Z", "lunch"],
    ["2026-12-29T10:00:00Z", "afternoon"],
    ["2026-12-29T13:59:59Z", "afternoon"],
    ["2026-12-29T14:00:00Z", "supper"],
    ["2026-12-29T18:59:59Z", "supper"],
    ["2026-12-29T19:00:00Z", "night"],
    ["2026-12-29T20:00:00Z", "night"],
    ["2026-07-01T02:00:00Z", "breakfast"],
  ] as const)("maps UTC %s to the local Georgian period %s", (date, expected) => {
    expect(mealPeriod(new Date(date))).toBe(expected);
  });
});

describe("scalable lunar illumination", () => {
  it("uses a right-lit first quarter and left-lit last quarter", () => {
    const waxing = moonIlluminationPolygon(.5, true);
    const waning = moonIlluminationPolygon(.5, false);
    expect(waxing).toContain("100.000% 50.000%");
    expect(waxing.slice(8, -1).split(", ")).not.toContain("0.000% 50.000%");
    expect(waning).toContain("0.000% 50.000%");
    expect(waning.slice(8, -1).split(", ")).not.toContain("100.000% 50.000%");
  });

  it("covers both lunar limbs at full moon, regardless of waxing or waning", () => {
    for (const waxing of [true, false]) {
      const full = moonIlluminationPolygon(1, waxing);
      expect(full).toContain("100.000% 50.000%");
      expect(full).toContain("0.000% 50.000%");
    }
  });

  it("traces the same edge twice at new moon, making the illuminated area zero", () => {
    const points = moonIlluminationPolygon(0, true).slice(8, -1).split(", ");
    expect(points.slice(0, 49)).toEqual(points.slice(49).reverse());
  });
});
