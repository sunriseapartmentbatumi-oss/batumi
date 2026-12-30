"use client";

import { getMoonIllumination, getPosition, type MoonIllumination } from "suncalc";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { BatumiWeather } from "./batumi-weather";
import { getWeatherPresentation, type Weather } from "@/lib/weather-art";
import { ApartmentTour, EarthGlobe } from "./globe-tour";
import { batumiDateKey } from "@/lib/weather-forecast";
import { BATUMI_TIME_ZONE, mealLabels, mealPeriod, moonIlluminationPolygon, type MealPeriod } from "@/lib/batumi-time";

const zone = BATUMI_TIME_ZONE;
const minuteMs = 60_000;
const moonPhases = [
  ["Nów", "New moon", "Новолуние"],
  ["Przybywający sierp", "Waxing crescent", "Растущий серп"],
  ["Pierwsza kwadra", "First quarter", "Первая четверть"],
  ["Przybywający garb", "Waxing gibbous", "Растущая Луна"],
  ["Pełnia", "Full moon", "Полнолуние"],
  ["Ubywający garb", "Waning gibbous", "Убывающая Луна"],
  ["Ostatnia kwadra", "Last quarter", "Последняя четверть"],
  ["Ubywający sierp", "Waning crescent", "Убывающий серп"],
] as const;

function moonPhaseIndex(phase: number) {
  const quarter = phase * 4;
  const nearest = Math.round(quarter);
  // Nazwę głównej fazy pokazujemy w pobliżu przejścia, a pomiędzy nimi sierp lub garb.
  return Math.abs(quarter - nearest) <= 0.045 ? (nearest * 2) % 8 : Math.floor(quarter) * 2 + 1;
}

function MoonPhase({ moon, locale, en }: { moon: MoonIllumination; locale: Locale; en: boolean }) {
  const clipPath = moonIlluminationPolygon(moon.fraction, moon.waxing);

  return (
    <figure className="now-moon" aria-label={locale === "ru" ? "Фаза Луны" : en ? "Moon phase" : "Faza Księżyca"}>
      <span className="now-moon-disc" aria-hidden="true">
        <span className="now-moon-lit" style={{ clipPath }} />
      </span>
      <figcaption>{moonPhases[moonPhaseIndex(moon.phase)][locale === "ru" ? 2 : en ? 1 : 0]}<small className="now-moon-illumination">{Math.round(moon.fraction * 100)}% {locale === "ru" ? "освещено" : en ? "illuminated" : "oświetlenia"}</small></figcaption>
    </figure>
  );
}

function MealIllustration({ period, locale, en }: { period: MealPeriod; locale: Locale; en: boolean }) {
  const style = { "--meal-image": `url("/meals/${period}.webp")` } as CSSProperties;
  return (
    <div className="now-meal" style={style}>
      <strong>{mealLabels[period][locale === "ru" ? 2 : en ? 1 : 0]}</strong>
      <small>{locale === "ru" ? "Иллюстрация ИИ" : en ? "AI illustration" : "Ilustracja AI"}</small>
    </div>
  );
}

export function BatumiNow({ locale }: { locale: Locale }) {
  const en = (locale !== "pl" && locale !== "ru");
  const language = locale === "ru" ? "ru-RU" : en ? "en-GB" : "pl-PL";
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
    <section id="batumi-teraz" className="batumi-now wrap" aria-label={locale === "ru" ? "Батуми сейчас" : en ? "Batumi right now" : "Batumi teraz"}>
      <div className="now-card now-time-card" data-weather={theme} data-night={night}>
        <h2>{locale === "ru" ? "Время в Батуми" : en ? "Time in Batumi" : "Czas w Batumi"}</h2>
        <div className="now-time-content">
          <div className="now-time-reading">
            <time className="now-clock" dateTime={now?.toISOString()}>{now ? timeFormat.format(now) : "—:—:—"}</time>
            <p>{now ? new Intl.DateTimeFormat(language, { timeZone: zone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now) : (locale === "ru" ? "Загрузка даты…" : en ? "Loading date…" : "Wczytywanie daty…")}</p>
            <small>{locale === "ru" ? "Грузия · местное время (UTC+4)" : en ? "Georgia · local time (UTC+4)" : "Gruzja · czas lokalny (UTC+4)"}</small>
            {sky ? <MoonPhase moon={sky.moon} locale={locale} en={en} /> : <div className="now-moon-placeholder" aria-hidden="true" />}
          </div>
          <EarthGlobe locale={locale} />
        </div>
        {sky ? <MealIllustration period={sky.meal} locale={locale} en={en} /> : <div className="now-meal now-meal-pending" aria-hidden="true" />}
      </div>
      <ApartmentTour locale={locale} />
      <BatumiWeather today={sky?.date} weather={currentWeather} unavailable={unavailable || Boolean(stale)} night={night} locale={locale} />
    </section>
  );
}
