import { BATUMI_TIME_ZONE } from "./batumi-time";
import { conditionOf, weatherCode, type Condition, type WeatherForecastDay } from "./weather-art";

export type ForecastPoint = {
  time: string;
  data: {
    instant: { details: { air_temperature: number } };
    next_1_hours?: { summary: { symbol_code: string } };
    next_6_hours?: { summary: { symbol_code: string } };
  };
};

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: BATUMI_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
});
const hourFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: BATUMI_TIME_ZONE, hour: "2-digit", hourCycle: "h23",
});

export function batumiDateKey(date: Date): string {
  const parts = dayFormat.formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Calendar arithmetic on local date keys, not the visitor's time zone. */
export function followingDates(today: string, count = 3): string[] {
  const start = Date.parse(`${today}T12:00:00Z`);
  if (!Number.isFinite(start)) return [];
  return Array.from({ length: count }, (_, i) =>
    new Date(start + (i + 1) * 86_400_000).toISOString().slice(0, 10));
}

const precipitationConditions = new Set<Condition>(["rain", "drizzle", "freezing", "snow", "sleet"]);

function daytimeCondition(points: ForecastPoint[]): Condition {
  const weights = new Map<Condition, number>();
  for (const point of points) {
    const hour = Number(hourFormat.format(new Date(point.time)));
    const one = point.data.next_1_hours?.summary.symbol_code;
    const six = point.data.next_6_hours?.summary.symbol_code;
    const symbol = one ?? six;
    const condition = conditionOf(weatherCode(symbol), symbol);
    if (condition === "unknown") continue;
    // The model's period begins at its timestamp. Count only overlap with 06–22 local.
    const duration = Math.max(0, Math.min(22, hour + (one ? 1 : 6)) - Math.max(6, hour));
    if (duration > 0) weights.set(condition, (weights.get(condition) ?? 0) + duration);
  }
  if (weights.has("thunder")) return "thunder";
  const sorted = [...weights].sort((a, b) => b[1] - a[1]);
  // Flag possible precipitation even if the rest of the day is dry.
  return sorted.find(([condition]) => precipitationConditions.has(condition))?.[0]
    ?? sorted[0]?.[0] ?? "unknown";
}

/**
 * Daily ranges are extrema of available point temperatures, not measured daily
 * extrema. MET uses hourly and later six-hour forecast steps.
 * Return four following days so a cached response remains useful across midnight.
 */
export function buildDailyForecast(points: ForecastPoint[], now: Date): WeatherForecastDay[] {
  const dates = followingDates(batumiDateKey(now), 4);
  const result: WeatherForecastDay[] = [];
  for (const date of dates) {
    const samples = points.filter(p => batumiDateKey(new Date(p.time)) === date)
      .sort((a, b) => Date.parse(a.time) - Date.parse(b.time));
    if (samples.length < 4) continue;
    const firstHour = Number(hourFormat.format(new Date(samples[0].time)));
    const lastHour = Number(hourFormat.format(new Date(samples[samples.length - 1].time)));
    // Do not call a fragment of a day a daily min/max.
    if (firstHour > 6 || lastHour < 18 || samples.some((p, i) =>
      i > 0 && Date.parse(p.time) - Date.parse(samples[i - 1].time) > 6 * 3_600_000)) continue;
    const temps = samples.map(p => p.data.instant.details.air_temperature);
    if (!temps.every(Number.isFinite)) continue;
    result.push({
      date,
      temperature_min: Math.min(...temps),
      temperature_max: Math.max(...temps),
      condition: daytimeCondition(samples),
    });
  }
  return result;
}
