"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { languageInfo } from "@/lib/languages";
import { visualText, weatherName, windName } from "@/lib/visual-translations";
import { getWeatherPresentation, precipitation, weatherAsset, weatherLabels, windMotion, type Condition, type Weather, type WeatherForecastDay } from "@/lib/weather-art";
import { followingDates } from "@/lib/weather-forecast";
import "./batumi-weather.css";

const particles = Array.from({ length: 28 }, (_, i) => ({
  "--x": `${(i * 43) % 97}%`,
  "--y": `${-15 + (i * 29) % 100}%`,
  "--delay": `${-(i * 0.37)}s`,
  "--size": `${2 + i % 4}px`,
}) as CSSProperties);

function WeatherArt({ asset, condition, symbol, night, wind, moving }: {
  asset: string; condition: Condition; symbol?: string; night: boolean;
  wind: ReturnType<typeof windMotion>; moving: boolean;
}) {
  const { rain, snow, mixed } = precipitation(condition, symbol);
  const drifting = asset !== "clear" && asset !== "night" && wind.direction !== null;
  const style = {
    "--weather-image": `url("/sunrise-media/weather/${asset}.webp?v=20270101-40")`,
    "--cloud-start-x": `${-wind.dx / 2}px`, "--cloud-start-y": `${-wind.dy / 2}px`,
    "--cloud-end-x": `${wind.dx / 2}px`, "--cloud-end-y": `${wind.dy / 2}px`,
    "--cloud-duration": `${wind.duration}s`,
    "--rain-drift": `${wind.rainDrift}px`, "--rain-angle": `${wind.rainAngle}deg`,
    "--rain-duration": `${wind.rainDuration}s`,
  } as CSSProperties;
  return (
    <div className="weather-art" style={style} data-moving={moving} data-night={night && asset !== "night"} aria-hidden="true">
      <div className="weather-sky">
        <span className="weather-photo" />
        {drifting && <span className="weather-cloud-motion" />}
      </div>
      {rain && <div className="weather-precipitation" data-precipitation="rain">
        {particles.slice(0, mixed || condition === "drizzle" ? 14 : 28).map((style, i) => <span key={i} style={style} />)}
      </div>}
      {snow && <div className="weather-precipitation" data-precipitation="snow">
        {particles.slice(mixed ? 14 : 0).map((style, i) => <span key={i} style={style} />)}
      </div>}
    </div>
  );
}

function ForecastDays({ daily, today, locale, unavailable }: {
  daily?: WeatherForecastDay[]; today?: string; locale: Locale; unavailable: boolean;
}) {
  const dates = today ? followingDates(today) : [];
  const weekday = new Intl.DateTimeFormat(languageInfo[locale].intl, { weekday: "short", timeZone: "UTC" });
  const calendar = new Intl.DateTimeFormat(languageInfo[locale].intl, { day: "2-digit", month: "2-digit", timeZone: "UTC" });

  return (
    <section className="now-forecast" aria-label={visualText(locale,"forecast")}>
      <h3>{visualText(locale,"nextDays")}</h3>
      {dates.length === 0 ? <p>{visualText(locale,"forecastLoading")}</p> : (
        <>
          <ul className="now-forecast-days">
            {dates.map((date, index) => {
              const day = Array.isArray(daily) ? daily.find(item => item.date === date) : undefined;
              const valid = day && Number.isFinite(day.temperature_min) && Number.isFinite(day.temperature_max)
                && day.temperature_min <= day.temperature_max;
              const condition = valid && day && Object.hasOwn(weatherLabels, day.condition) ? day.condition : "unknown";
              const asset = valid ? weatherAsset(condition, false) : null;
              const style = asset ? { "--forecast-image": `url("/sunrise-media/weather/${asset}.webp?v=20270101-40")` } as CSSProperties : undefined;
              const dayDate = new Date(`${date}T12:00:00Z`);
              return (
                <li key={date} className="forecast-day" data-art={asset !== null} style={style}>
                  <time dateTime={date} className="forecast-date">
                    <strong>{index === 0 ? (visualText(locale,"tomorrow")) : weekday.format(dayDate)}</strong>
                    <span>{calendar.format(dayDate)}</span>
                  </time>
                  {valid && day ? <>
                    <span className="forecast-condition">{weatherName(locale,condition,true)}</span>
                    <span className="forecast-temperatures">
                      <span><small>{visualText(locale,"low")}</small><strong>{Math.round(day.temperature_min)}°</strong></span>
                      <span><small>{visualText(locale,"high")}</small><strong>{Math.round(day.temperature_max)}°</strong></span>
                    </span>
                  </> : <span className="forecast-no-data">{unavailable ? (visualText(locale,"unavailable")) : daily ? (visualText(locale,"noData")) : (visualText(locale,"loading"))}</span>}
                </li>
              );
            })}
          </ul>
          {daily && daily.length > 0 && <small className="forecast-note">{visualText(locale,"sampleNote")}</small>}
        </>
      )}
    </section>
  );
}

export const BatumiWeather = memo(function BatumiWeather({ weather, unavailable, night, locale, today }: {
  weather: Weather | null; unavailable: boolean; night: boolean; locale: Locale; today?: string;
}) {
  const card = useRef<HTMLDivElement>(null);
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
  const asset = weatherAsset(condition, night);
  const wind = windMotion(weather?.wind_speed_10m ?? 0, weather?.wind_from_direction);
  const { rain, snow } = precipitation(condition, weather?.symbol_code);
  const hasMotion = asset !== null && (rain || snow || (asset !== "clear" && asset !== "night" && wind.direction !== null));
  const motionLabel = playing
    ? (visualText(locale,"pauseWeather"))
    : (visualText(locale,"playWeather"));

  return (
    <div ref={card} className="now-card now-weather-card" data-theme={theme} data-dark={asset !== null}>
      {asset && <WeatherArt key={`${asset}-${night}`} asset={asset} condition={condition} symbol={weather?.symbol_code} night={night} wind={wind} moving={playing && visible} />}
      <h2>{visualText(locale,"weather")}</h2>
      {weather ? <>
        <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
        <p>{weatherName(locale,condition)}</p>
        <p className="now-wind">
          {wind.to !== null && <span className="weather-wind-arrow" style={{ rotate: `${wind.to}deg` }} aria-hidden="true">↑</span>}
          <span>
            <strong>{gale ? (visualText(locale,"gale")) : (visualText(locale,"wind"))} {Math.round(weather.wind_speed_10m)} km/h</strong>
            <span className="now-wind-direction">
              {wind.calm ? (visualText(locale,"calm")) : wind.cardinal && wind.direction !== null
                ? `${windName(locale,wind.direction)} (${wind.cardinal[0]} · ${Math.round(wind.direction)%360}°)`
                : (visualText(locale,"directionUnavailable"))}
            </span>
          </span>
        </p>
        <small>{visualText(locale,"dataFor")} {new Intl.DateTimeFormat(languageInfo[locale].intl, { timeZone: "Asia/Tbilisi", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (visualText(locale,"refreshUnavailable"))}</small>
      </> : <p role="status">{unavailable ? (visualText(locale,"weatherUnavailable")) : (visualText(locale,"weatherLoading"))}</p>}
      <ForecastDays daily={weather ? weather.daily ?? [] : undefined} today={today} locale={locale} unavailable={unavailable} />
      <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {visualText(locale,"model")}{(asset || weather?.daily?.length) ? <span className="weather-art-credit">{visualText(locale,"artCredit")}</span> : null}</small>
      {hasMotion && reduceMotion !== null && (
        <button className="weather-motion" type="button" title={motionLabel} aria-label={motionLabel} onClick={() => setMotionOverride(!playing)}>
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
