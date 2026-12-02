"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import "./batumi-weather.css";

export type Weather = {
  time: number;
  temperature_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  symbol_code?: string;
};

const labels = {
  clear: ["Bezchmurnie", "Clear sky"],
  fair: ["Przeważnie pogodnie", "Mostly clear"],
  partly: ["Częściowe zachmurzenie", "Partly cloudy"],
  cloudy: ["Zachmurzenie", "Cloudy"],
  fog: ["Mgła", "Fog"],
  drizzle: ["Mżawka", "Drizzle"],
  freezing: ["Marznące opady", "Freezing precipitation"],
  rain: ["Deszcz", "Rain"],
  snow: ["Śnieg", "Snow"],
  sleet: ["Deszcz ze śniegiem", "Sleet"],
  thunder: ["Burza", "Thunderstorm"],
  unknown: ["Aktualne warunki", "Current conditions"],
} as const;

function conditionOf(code: number, symbol?: string): keyof typeof labels {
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
  // Beaufort 8 zaczyna się przy 17,2 m/s, a prognoza jest podana w km/h.
  const gale = weather !== null && weather.wind_speed_10m >= 17.2 * 3.6;
  return { condition, gale, theme: gale ? "gale" as const : condition };
}

const particles = Array.from({ length: 14 }, (_, i) => ({
  "--x": `${(i * 43) % 97}%`,
  "--y": `${8 + (i * 29) % 68}%`,
  "--delay": `${-(i * 0.41)}s`,
  "--size": `${3 + i % 4}px`,
}) as CSSProperties);

function WeatherArt({ condition, symbol, night, gale, moving }: {
  condition: keyof typeof labels; symbol?: string; night: boolean; gale: boolean; moving: boolean;
}) {
  const thunder = condition === "thunder";
  const mixed = condition === "sleet" || (thunder && Boolean(symbol?.includes("sleet")));
  const snow = mixed || condition === "snow" || (thunder && Boolean(symbol?.includes("snow")));
  const rain = mixed || ["rain", "drizzle", "freezing"].includes(condition) || (thunder && !snow);
  const clear = condition === "clear" || condition === "fair";
  const cloud = !clear && condition !== "fog" && condition !== "unknown";

  return (
    <div className="weather-art" data-moving={moving} aria-hidden="true">
      {(clear || condition === "partly") && <span className={night ? "weather-moon" : "weather-sun"} />}
      {cloud && <>
        <span className="weather-cloud weather-cloud-back" />
        <span className="weather-cloud weather-cloud-front" />
      </>}
      {rain && <div className="weather-precipitation" data-precipitation="rain">
        {particles.slice(0, mixed || condition === "drizzle" ? 8 : 14).map((style, i) => <span key={i} style={style} />)}
      </div>}
      {snow && <div className="weather-precipitation" data-precipitation="snow">
        {particles.slice(mixed ? 6 : 0).map((style, i) => <span key={i} style={style} />)}
      </div>}
      {condition === "fog" && <span className="weather-fog" />}
      {gale && <span className="weather-waves" />}
      {thunder && <span className="weather-lightning" />}
    </div>
  );
}

export const BatumiWeather = memo(function BatumiWeather({ weather, unavailable, night, locale }: {
  weather: Weather | null; unavailable: boolean; night: boolean; locale: Locale;
}) {
  const card = useRef<HTMLDivElement>(null);
  const en = locale === "en";
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const playing = motionOverride ?? reduceMotion === false;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const readPreference = () => setReduceMotion(preference.matches);
    readPreference();
    preference.addEventListener("change", readPreference);
    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (observer && card.current) observer.observe(card.current);
    else setVisible(true);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", readPreference);
    };
  }, []);

  const { condition, gale, theme } = getWeatherPresentation(weather);
  const hasArt = weather !== null && (condition !== "unknown" || gale);
  const dark = night || gale || ["cloudy", "rain", "drizzle", "freezing", "sleet", "thunder"].includes(condition);
  const motionLabel = playing
    ? (en ? "Pause weather animation" : "Wstrzymaj animację pogody")
    : (en ? "Play weather animation" : "Włącz animację pogody");

  return (
    <div ref={card} className="now-card now-weather-card" data-theme={theme} data-dark={dark}>
      {hasArt && (
        <WeatherArt key={`${condition}-${night}-${gale}`} condition={condition} symbol={weather.symbol_code} night={night} gale={gale} moving={playing && visible} />
      )}
      <h2>{en ? "Weather in Batumi" : "Pogoda w Batumi"}</h2>
      {weather ? <>
        <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
        <p>{labels[condition][en ? 1 : 0]} · {gale ? (en ? "Gale-force wind" : "Wiatr sztormowy") : (en ? "Wind" : "Wiatr")} {Math.round(weather.wind_speed_10m)} km/h</p>
        <small>{en ? "Data for" : "Dane na"} {new Intl.DateTimeFormat(en ? "en-GB" : "pl-PL", { timeZone: "Asia/Tbilisi", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (en ? " · refresh unavailable" : " · odświeżenie niedostępne")}</small>
      </> : <p role="status">{unavailable ? (en ? "Weather temporarily unavailable." : "Pogoda chwilowo niedostępna.") : (en ? "Loading weather…" : "Wczytywanie pogody…")}</p>}
      <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {en ? "Model forecast · refresh every 15 min" : "Prognoza modelowa · odświeżanie co 15 min"}</small>
      {hasArt && reduceMotion !== null && (
        <button className="weather-motion" type="button" title={motionLabel} aria-label={motionLabel} onClick={() => setMotionOverride(!playing)}>
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
