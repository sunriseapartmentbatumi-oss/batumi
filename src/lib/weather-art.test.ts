import { describe, expect, it } from "vitest";
import { getWeatherPresentation, precipitation, weatherAsset, windMotion } from "./weather-art";

describe("weather illustrations", () => {
  it("uses the current condition and day/night without substituting a gale for precipitation", () => {
    expect(weatherAsset("clear", false)).toBe("clear");
    expect(weatherAsset("clear", true)).toBe("night");
    expect(weatherAsset("fog", true)).toBe("fog");
    expect(weatherAsset("unknown", false)).toBeNull();
    const weather = { time: 0, temperature_2m: 8, weather_code: 63, wind_speed_10m: 70 };
    expect(getWeatherPresentation(weather)).toEqual({ condition: "rain", gale: true, theme: "gale" });
    expect(precipitation("sleet")).toEqual({ rain: true, snow: true, mixed: true });
    expect(precipitation("thunder", "heavysnowandthunder").snow).toBe(true);
    expect(precipitation("fog").rain).toBe(false);
  });

  it("shows where wind comes from while moving toward the opposite direction", () => {
    const north = windMotion(18, 0);
    expect(north.cardinal?.[0]).toBe("N");
    expect(north.to).toBe(180);
    expect(north.dy).toBeGreaterThan(0);
    expect(north.dx).toBeCloseTo(0);
    expect(windMotion(18, 90).dx).toBeLessThan(0);
    expect(windMotion(18, 180).dy).toBeLessThan(0);
    expect(windMotion(18, 270).dx).toBeGreaterThan(0);
    expect(windMotion(18, 315).cardinal?.[0]).toBe("NW");
    expect(windMotion(18, 360).direction).toBe(0);
  });

  it("increases drift and reduces duration with wind speed, and slants falling drops", () => {
    const mild = windMotion(5, 270);
    const strong = windMotion(50, 270);
    expect(strong.dx).toBeGreaterThan(mild.dx);
    expect(strong.duration).toBeLessThan(mild.duration);
    expect(strong.rainDrift).toBeGreaterThan(mild.rainDrift);
    expect(strong.rainAngle).toBeLessThan(0);
    expect(windMotion(50, 90).rainAngle).toBeGreaterThan(0);
  });

  it("never invents direction for calm, absent or invalid wind data", () => {
    for (const wind of [windMotion(0, 180), windMotion(10), windMotion(10, -1), windMotion(10, NaN), windMotion(10, 361)]) {
      expect(wind.direction).toBeNull();
      expect(wind.dx).toBeCloseTo(0);
      expect(wind.dy).toBeCloseTo(0);
      expect(wind.rainDrift).toBeCloseTo(0);
    }
    expect(windMotion(.1, 150).calm).toBe(true);
  });
});
