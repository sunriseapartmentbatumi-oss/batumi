"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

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
  return (
    <section className="batumi-now wrap" aria-label={en ? "Batumi right now" : "Batumi teraz"}>
      <div className="now-card">
        <h2>{en ? "Time in Batumi" : "Czas w Batumi"}</h2>
        <time className="now-clock" dateTime={now?.toISOString()}>{now ? timeFormat.format(now) : "—:—:—"}</time>
        <p>{now ? new Intl.DateTimeFormat(language, { timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now) : (en ? "Loading date…" : "Wczytywanie daty…")}</p>
        <small>{en ? "Georgia · local time (UTC+4)" : "Gruzja · czas lokalny (UTC+4)"}</small>
      </div>
      <div className="now-card">
        <h2>{en ? "Weather in Batumi" : "Pogoda w Batumi"}</h2>
        {weather && !stale ? <>
          <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
          <p>{conditions(weather.weather_code, en)} · {en ? "Wind" : "Wiatr"} {Math.round(weather.wind_speed_10m)} km/h</p>
          <small>{en ? "Data for" : "Dane na"} {new Intl.DateTimeFormat(language, { timeZone: zone, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (en ? " · refresh unavailable" : " · odświeżenie niedostępne")}</small>
        </> : <p role="status">{unavailable || stale ? (en ? "Weather temporarily unavailable." : "Pogoda chwilowo niedostępna.") : (en ? "Loading weather…" : "Wczytywanie pogody…")}</p>}
        <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · {en ? "Model forecast · refresh every 15 min" : "Prognoza modelowa · odświeżanie co 15 min"}</small>
      </div>
    </section>
  );
}
