import { describe, expect, it } from "vitest";
import { batumiDateKey, buildDailyForecast, followingDates, type ForecastPoint } from "./weather-forecast";

const hour = 3_600_000;
function day(date: string, step = 1, condition = "clearsky_day"): ForecastPoint[] {
  // Batumi is UTC+4; fixtures begin at local midnight.
  const start = Date.parse(`${date}T00:00:00+04:00`);
  return Array.from({ length: 24 / step }, (_, i) => {
    const localHour = i * step;
    const symbol = { summary: { symbol_code: condition } };
    return {
      time: new Date(start + hour * localHour).toISOString(),
      data: {
        instant: { details: { air_temperature: 5 + Math.min(localHour, 24 - localHour) } },
        ...(step === 1 ? { next_1_hours: symbol } : { next_6_hours: symbol }),
      },
    };
  });
}
describe("three-day Batumi forecast", () => {
  it("uses Batumi's calendar day at UTC midnight boundaries, including New Year", () => {
    expect(batumiDateKey(new Date("2026-12-29T19:59:00Z"))).toBe("2026-12-29");
    expect(batumiDateKey(new Date("2026-12-29T20:00:00Z"))).toBe("2026-12-30");
    expect(followingDates("2026-12-30")).toEqual(["2026-12-31", "2027-01-01", "2027-01-02"]);
  });
  it("returns sample extrema for hourly and six-hour forecasts, including a spare date for cached midnight", () => {
    const result = buildDailyForecast([
      ...day("2026-12-30"),
      ...day("2026-12-31"),
      ...day("2027-01-01", 6, "rain"),
      ...day("2027-01-02", 6, "cloudy"),
    ], new Date("2026-12-29T19:59:00Z"));
    expect(result.map(d=>d.date)).toEqual(["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
    expect(result[0]).toEqual({ date: "2026-12-30", temperature_min: 5, temperature_max: 17, condition: "clear" });
    expect(result[2].condition).toBe("rain");
    expect(result[2].temperature_max).toBe(17);
  });
  it("flags daytime precipitation even when the rest of the day is sunny, without inventing rain from night", () => {
    const samples = day("2026-12-30");
    samples[3].data.next_1_hours!.summary.symbol_code = "rain";
    const now = new Date("2026-12-29T19:00:00Z");
    expect(buildDailyForecast(samples, now)[0].condition).toBe("clear");
    samples[14].data.next_1_hours!.summary.symbol_code = "rain";
    expect(buildDailyForecast(samples, now)[0].condition).toBe("rain");
    samples[20].data.next_1_hours!.summary.symbol_code = "rainandthunder";
    expect(buildDailyForecast(samples, now)[0].condition).toBe("thunder");
  });
  it("does not present a fragment or large gaps as a complete daily range", () => {
    const samples = day("2026-12-30");
    const now = new Date("2026-12-29T19:00:00Z");
    expect(buildDailyForecast(samples.slice(8), now)).toEqual([]);
    expect(buildDailyForecast(samples.filter((_,i)=>i<5 || i>14), now)).toEqual([]);
    expect(buildDailyForecast([], now)).toEqual([]);
  });
  it("handles absent weather symbols without inventing a condition", () => {
    const samples = day("2026-12-30").map(({time, data})=>({time, data:{instant:data.instant}}));
    expect(buildDailyForecast(samples, new Date("2026-12-29T19:00:00Z"))[0].condition).toBe("unknown");
  });
});
