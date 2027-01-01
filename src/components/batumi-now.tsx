"use client";

import { getMoonIllumination, getPosition, type MoonIllumination } from "suncalc";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { languageInfo } from "@/lib/languages";
import { visualText, lunarName, mealName } from "@/lib/visual-translations";
import { BatumiWeather } from "./batumi-weather";
import { getWeatherPresentation, type Weather } from "@/lib/weather-art";
import { ApartmentTour, EarthGlobe } from "./globe-tour";
import { batumiDateKey } from "@/lib/weather-forecast";
import { BATUMI_TIME_ZONE, mealPeriod, moonIlluminationPolygon, type MealPeriod } from "@/lib/batumi-time";

const zone = BATUMI_TIME_ZONE;
const minuteMs = 60_000;
function moonPhaseIndex(phase: number) {
  const quarter = phase * 4;
  const nearest = Math.round(quarter);
  // Nazwę głównej fazy pokazujemy w pobliżu przejścia, a pomiędzy nimi sierp lub garb.
  return Math.abs(quarter - nearest) <= 0.045 ? (nearest * 2) % 8 : Math.floor(quarter) * 2 + 1;
}

function MoonPhase({ moon, locale }: { moon: MoonIllumination; locale: Locale }) {
  const clipPath = moonIlluminationPolygon(moon.fraction, moon.waxing);

  return (
    <figure className="now-moon" aria-label={visualText(locale,"moon")}>
      <span className="now-moon-disc" aria-hidden="true">
        <span className="now-moon-lit" style={{ clipPath }} />
      </span>
      <figcaption>{lunarName(locale,moonPhaseIndex(moon.phase))}<small className="now-moon-illumination">{Math.round(moon.fraction * 100)}% {visualText(locale,"lit")}</small></figcaption>
    </figure>
  );
}

function MealIllustration({ period, locale }: { period: MealPeriod; locale: Locale }) {
  const style = { "--meal-image": `url("/sunrise-media/meals/${period}.webp?v=20270101-40")` } as CSSProperties;
  return (
    <div className="now-meal" style={style}>
      <strong>{mealName(locale,period)}</strong>
      <small>{visualText(locale,"illustration")}</small>
    </div>
  );
}

export function BatumiNow({ locale }: { locale: Locale }) {
  const language = languageInfo[locale].intl;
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
  const currentWeather = stale ? null : weather;
  const { theme } = useMemo(() => getWeatherPresentation(currentWeather), [currentWeather]);
  const minute = now ? Math.floor(now.getTime() / minuteMs) : null;
  const sky = useMemo(() => {
    if (minute === null) return null;
    const time = new Date(minute * minuteMs);
    return { night: getPosition(time, 41.6209, 41.5921).altitude < 0, moon: getMoonIllumination(time), meal: mealPeriod(time), date: batumiDateKey(time) };
  }, [minute]);
  const night = sky?.night ?? false;
  return (
    <section id="batumi-teraz" className="batumi-now wrap" aria-label={visualText(locale,"now")}>
      <div className="now-card now-time-card" data-weather={theme} data-night={night}>
        <h2>{visualText(locale,"time")}</h2>
        <div className="now-time-content">
          <div className="now-time-reading">
            <time className="now-clock" dateTime={now?.toISOString()}>{now ? timeFormat.format(now) : "—:—:—"}</time>
            <p>{now ? new Intl.DateTimeFormat(language, { timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now) : (visualText(locale,"dateLoading"))}</p>
            <small>{visualText(locale,"localTime")}</small>
            {sky ? <MoonPhase moon={sky.moon} locale={locale} /> : <div className="now-moon-placeholder" aria-hidden="true" />}
          </div>
          <EarthGlobe locale={locale} />
        </div>
        {sky ? <MealIllustration period={sky.meal} locale={locale} /> : <div className="now-meal now-meal-pending" aria-hidden="true" />}
      </div>
      <ApartmentTour locale={locale} />
      <BatumiWeather today={sky?.date} weather={currentWeather} unavailable={unavailable || Boolean(stale)} night={night} locale={locale} />
    </section>
  );
}
