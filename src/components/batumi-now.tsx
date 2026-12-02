"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { BatumiWeather, type Weather } from "./batumi-weather";
import { GlobeTour } from "./globe-tour";

const zone = "Asia/Tbilisi";

function ClockScene({ night }: { night: boolean }) {
  return <svg className="now-scene" viewBox="0 0 120 90" aria-hidden="true">
    {night ? <g className="scene-moon"><path d="M71 12a23 23 0 1 0 22 32A24 24 0 0 1 71 12Z" fill="#dfc593" /><circle cx="29" cy="16" r="2" fill="#dfc593" /><circle cx="102" cy="20" r="2" fill="#dfc593" /></g> : <g className="scene-sun"><circle cx="68" cy="33" r="17" fill="#d5ad65" />{[0,45,90,135,180,225,270,315].map(a=><path key={a} d="M68 6v5" stroke="#d5ad65" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 68 33)`} />)}</g>}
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
        if (![data.time, data.temperature_2m, data.weather_code, data.wind_speed_10m].every(Number.isFinite)) throw new Error("weather");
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
        {now && <ClockScene night={night} />}
        <h2>{en ? "Time in Batumi" : "Czas w Batumi"}</h2>
        <time className="now-clock" dateTime={now?.toISOString()}>{now ? timeFormat.format(now) : "—:—:—"}</time>
        <p>{now ? new Intl.DateTimeFormat(language, { timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now) : (en ? "Loading date…" : "Wczytywanie daty…")}</p>
        <small>{en ? "Georgia · local time (UTC+4)" : "Gruzja · czas lokalny (UTC+4)"}</small>
      </div>
      <GlobeTour locale={locale} />
      <BatumiWeather weather={stale ? null : weather} unavailable={unavailable || Boolean(stale)} night={night} locale={locale} />
    </section>
  );
}
