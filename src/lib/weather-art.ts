export type Weather = {
  time: number;
  temperature_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  wind_from_direction?: number;
  symbol_code?: string;
  daily?: WeatherForecastDay[];
};

export const weatherLabels = {
  clear: ["Bezchmurnie", "Clear sky", "Ясно"],
  fair: ["Przeważnie pogodnie", "Mostly clear", "Преимущественно ясно"],
  partly: ["Częściowe zachmurzenie", "Partly cloudy", "Переменная облачность"],
  cloudy: ["Zachmurzenie", "Cloudy", "Облачно"],
  fog: ["Mgła", "Fog", "Туман"],
  drizzle: ["Mżawka", "Drizzle", "Морось"],
  freezing: ["Marznące opady", "Freezing precipitation", "Замерзающие осадки"],
  rain: ["Deszcz", "Rain", "Дождь"],
  snow: ["Śnieg", "Snow", "Снег"],
  sleet: ["Deszcz ze śniegiem", "Sleet", "Дождь со снегом"],
  thunder: ["Burza", "Thunderstorm", "Гроза"],
  unknown: ["Aktualne warunki", "Current conditions", "Текущие условия"],
} as const;

export type Condition = keyof typeof weatherLabels;

export type WeatherForecastDay = {
  date: string;
  temperature_min: number;
  temperature_max: number;
  condition: Condition;
};

export function weatherCode(symbol: string | undefined) {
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

export function conditionOf(code: number, symbol?: string): Condition {
  if (code >= 95) return "thunder";
  if (symbol?.includes("sleet")) return "sleet";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  if ([56, 57, 66, 67].includes(code)) return "freezing";
  if ([51, 53, 55].includes(code)) return "drizzle";
  if ([61, 63, 65, 80, 81, 82].includes(code)) return "rain";
  if ([45, 48].includes(code)) return "fog";
  if (code === 3) return "cloudy";
  if (code === 2) return "partly";
  if (code === 1) return "fair";
  if (code === 0) return "clear";
  return "unknown";
}

export function getWeatherPresentation(weather: Weather | null) {
  const condition = weather ? conditionOf(weather.weather_code, weather.symbol_code) : "unknown";
  const gale = weather !== null && weather.wind_speed_10m >= 17.2 * 3.6;
  return { condition, gale, theme: gale ? "gale" as const : condition };
}

export function weatherAsset(condition: Condition, night: boolean) {
  switch (condition) {
    case "clear": return night ? "night" : "clear";
    case "fair": case "partly": return "partly";
    case "cloudy": case "fog": case "snow": case "thunder": return condition;
    case "sleet": case "drizzle": case "freezing": case "rain": return "rain";
    default: return null;
  }
}

export function precipitation(condition: Condition, symbol?: string) {
  const thunder = condition === "thunder";
  const mixed = condition === "sleet" || (thunder && Boolean(symbol?.includes("sleet")));
  const snow = mixed || condition === "snow" || (thunder && Boolean(symbol?.includes("snow")));
  const rain = mixed || ["rain", "drizzle", "freezing"].includes(condition) || (thunder && !snow);
  return { rain, snow, mixed };
}

const directions = [
  ["N", "północy", "north"], ["NE", "północnego wschodu", "northeast"],
  ["E", "wschodu", "east"], ["SE", "południowego wschodu", "southeast"],
  ["S", "południa", "south"], ["SW", "południowego zachodu", "southwest"],
  ["W", "zachodu", "west"], ["NW", "północnego zachodu", "northwest"],
] as const;

/** Degrees indicate where wind comes FROM; animation moves TO, on a north-up plane. */
export function windMotion(speed: number, from?: number) {
  const safeSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
  const calm = safeSpeed < 0.5;
  const valid = typeof from === "number" && Number.isFinite(from) && from >= 0 && from <= 360;
  const direction = !calm && valid ? from % 360 : null;
  const angle = direction === null ? 0 : direction * Math.PI / 180;
  const x = direction === null ? 0 : -Math.sin(angle);
  const y = direction === null ? 0 : Math.cos(angle);
  const distance = Math.min(72, 18 + safeSpeed * .85);
  const rainDrift = x * Math.min(105, safeSpeed * 1.8);
  return {
    calm, direction,
    cardinal: direction === null ? null : directions[Math.round(direction / 45) % 8],
    to: direction === null ? null : (direction + 180) % 360,
    dx: x * distance, dy: y * distance,
    duration: Math.max(6, 32 - safeSpeed * .43),
    rainDrift,
    rainAngle: -Math.atan2(rainDrift, 250) * 180 / Math.PI,
    rainDuration: Math.max(.85, 1.7 - safeSpeed * .009),
  };
}
