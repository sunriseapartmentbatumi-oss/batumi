"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GlobeTour } from "./globe-tour";

type Weather = { time: number; temperature_2m: number; weather_code: number; wind_speed_10m: number };
const zone = "Asia/Tbilisi";

function conditions(code: number, en: boolean): string {
  if (code === 0) return en ? "Clear sky" : "Bezchmurnie";
  if (code <= 3) return en ? "Cloudy spells" : "Zachmurzenie";
  if (code === 45 || code === 48) return en ? "Fog" : "Mgła";
  if (code >= 95) return en ? "Thunderstorms" : "Burze";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return en ? "Snow" : "Śnieg";
  if ([56, 57, 66, 67].includes(code)) return en ? "Freezing precipitation" : "Marznące opady";
  if ([51, 53, 55].includes(code)) return en ? "Drizzle" : "Mżawka";
  if ([61, 63, 65, 80, 81, 82].includes(code)) return en ? "Rain" : "Deszcz";
  return en ? "Current conditions" : "Aktualne warunki";
}

function WeatherScene({ night, code }: { night: boolean; code?: number }) {
  const rain = code !== undefined && ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95);
  const snow = code !== undefined && [71, 73, 75, 77, 85, 86].includes(code);
  const cloudy = code !== undefined && code !== 0;
  return <svg className="now-scene" viewBox="0 0 120 90" aria-hidden="true">
    {night ? <g className="scene-moon"><path d="M71 12a23 23 0 1 0 22 32A24 24 0 0 1 71 12Z" fill="#dfc593" /><circle cx="29" cy="16" r="2" fill="#dfc593" /><circle cx="102" cy="20" r="2" fill="#dfc593" /></g> : <g className="scene-sun"><circle cx="68" cy="33" r="17" fill="#d5ad65" />{[0,45,90,135,180,225,270,315].map(a=><path key={a} d="M68 6v5" stroke="#d5ad65" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 68 33)`} />)}</g>}
    {cloudy && <path className="scene-cloud" d="M29 61a13 13 0 0 1 0-26 21 21 0 0 1 39-4 16 16 0 1 1 12 30Z" fill="#c6d3dd" stroke="#899eaf" strokeWidth="1.5" />}
    {rain && <g className="scene-rain" stroke="#789cb6" strokeWidth="3" strokeLinecap="round"><path d="m36 68-4 9m23-9-4 9m23-9-4 9" /></g>}
    {snow && <g className="scene-rain" fill="#c6d3dd"><circle cx="34" cy="73" r="3"/><circle cx="54" cy="78" r="3"/><circle cx="74" cy="73" r="3"/></g>}
    {code !== undefined && code >= 95 && <path d="m58 53-8 15h8l-5 15 18-21h-9l7-9" fill="#d5ad65" />}
    {code === 45 && <g stroke="#899eaf" strokeWidth="2"><path d="M20 70h70M29 78h70"/></g>}
  </svg>;
}

// Approximate solar elevation for Batumi; avoids using the visitor's time zone.
function isDaylight(date: Date) {
  const day = (date.getTime() - Date.UTC(date.getUTCFullYear(), 0, 0)) / 86400000;
  const declination = 23.44 * Math.sin(2 * Math.PI * (day - 81) / 365.25) * Math.PI / 180;
  const latitude = 41.6209 * Math.PI / 180;
  const hourAngle = ((date.getUTCHours() + date.getUTCMinutes() / 60 + 41.5921 / 15) - 12) * Math.PI / 12;
  return Math.sin(latitude) * Math.sin(declination) + Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle) > 0;
}

export function BatumiNow({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const language = en ? "en-GB" : "pl-PL";
  const [now, setNow] = useState<Date | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const update = async () => {
      controller?.abort();
      controller = new AbortController();
      try {
        const response = await fetch("/api/weather", { signal: controller.signal });
        if (!response.ok) throw new Error("weather");
        const data: Weather = await response.json();
        if (!Number.isFinite(data.time) || !Number.isFinite(data.temperature_2m)) throw new Error("weather");
        if (active) { setWeather(data); setUnavailable(false); }
      } catch {
        if (active && !controller.signal.aborted) setUnavailable(true);
      }
    };
    void update();
    const timer = setInterval(() => void update(), 15 * 60 * 1000);
    return () => { active = false; controller?.abort(); clearInterval(timer); };
  }, []);
  const timeFormat = new Intl.DateTimeFormat(language, { timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const stale = weather && now && now.getTime() - weather.time * 1000 > 2 * 60 * 60 * 1000;
  const night = now ? !isDaylight(now) : false;
  return (
    <section className="batumi-now wrap" aria-label={en ? "Batumi right now" : "Batumi teraz"}>
      <div className={`now-card now-time-card ${night ? "now-night" : "now-day"}`}>
        {now && <WeatherScene night={night} />}
        <h2>{en ? "Time in Batumi" : "Czas w Batumi"}</h2>
        <time className="now-clock" dateTime={now?.toISOString()}>{now ? timeFormat.format(now) : "—:—:—"}</time>
        <p>{now ? new Intl.DateTimeFormat(language, { timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now) : (en ? "Loading date…" : "Wczytywanie daty…")}</p>
        <small>{en ? "Georgia · local time (UTC+4)" : "Gruzja · czas lokalny (UTC+4)"}</small>
      </div>
      <GlobeTour locale={locale} />
      <div className={`now-card now-weather-card ${night ? "now-night" : "now-day"}`}>
        {weather && !stale && <WeatherScene night={night} code={weather.weather_code} />}
        <h2>{en ? "Weather in Batumi" : "Pogoda w Batumi"}</h2>
        {weather && !stale ? <>
          <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
          <p>{conditions(weather.weather_code, en)} · {en ? "Wind" : "Wiatr"} {Math.round(weather.wind_speed_10m)} km/h</p>
          <small>{en ? "Data for" : "Dane na"} {new Intl.DateTimeFormat(language, { timeZone: zone, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (en ? " · refresh unavailable" : " · odświeżenie niedostępne")}</small>
        </> : <p role="status">{unavailable || stale ? (en ? "Weather temporarily unavailable." : "Pogoda chwilowo niedostępna.") : (en ? "Loading weather…" : "Wczytywanie pogody…")}</p>}
        <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {en ? "Model forecast · refresh every 15 min" : "Prognoza modelowa · odświeżanie co 15 min"}</small>
      </div>
    </section>
  );
}
