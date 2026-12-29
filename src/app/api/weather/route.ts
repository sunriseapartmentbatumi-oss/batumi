import { NextResponse } from "next/server";
import { z } from "zod";

const forecastSchema = z.object({ properties: z.object({
  meta: z.object({ updated_at: z.string().datetime() }),
  timeseries: z.array(z.object({ time: z.string().datetime(), data: z.object({
    instant: z.object({ details: z.object({ air_temperature: z.number().min(-70).max(65), wind_speed: z.number().nonnegative(), wind_from_direction: z.number().min(0).max(360).optional().catch(undefined) }) }),
    next_1_hours: z.object({ summary: z.object({ symbol_code: z.string() }) }).optional(),
    next_6_hours: z.object({ summary: z.object({ symbol_code: z.string() }) }).optional(),
  }) })).min(1),
}) });

function weatherCode(symbol: string | undefined) {
  if (!symbol) return -1;
  if (symbol.includes("thunder")) return 95;
  if (symbol.includes("snow") || symbol.includes("sleet")) return 73;
  if (symbol.includes("rain")) return 63;
  if (symbol.includes("fog")) return 45;
  if (symbol.startsWith("clearsky")) return 0;
  if (symbol.startsWith("fair")) return 1;
  if (symbol.startsWith("partlycloudy")) return 2;
  if (symbol.startsWith("cloudy")) return 3;
  return -1;
}

export async function GET() {
  try {
    const response = await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=41.6209&lon=41.5921", {
      headers: { "User-Agent": "SunriseApartmentBatumi/1.0 https://github.com/sunriseapartmentbatumi-oss/batumi" },
      next: { revalidate: 900 }, signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("weather-unavailable");
    const { properties } = forecastSchema.parse(await response.json());
    if (Date.now() - Date.parse(properties.meta.updated_at) > 24 * 60 * 60 * 1000) throw new Error("weather-stale");
    const point = properties.timeseries.reduce((a, b) => Math.abs(Date.parse(a.time) - Date.now()) <= Math.abs(Date.parse(b.time) - Date.now()) ? a : b);
    if (Math.abs(Date.now() - Date.parse(point.time)) > 2 * 60 * 60 * 1000) throw new Error("weather-stale");
    const details = point.data.instant.details;
    const symbol = point.data.next_1_hours?.summary.symbol_code ?? point.data.next_6_hours?.summary.symbol_code;
    return NextResponse.json({ time: Date.parse(point.time) / 1000, temperature_2m: details.air_temperature,
      weather_code: weatherCode(symbol), symbol_code: symbol,
      wind_speed_10m: details.wind_speed * 3.6, wind_from_direction: details.wind_from_direction,
    }, { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=60" } });
  } catch {
    return NextResponse.json({ error: "weather-unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
