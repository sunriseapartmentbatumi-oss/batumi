"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { getWeatherPresentation, precipitation, weatherAsset, weatherLabels, windMotion, type Condition, type Weather } from "@/lib/weather-art";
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
    "--weather-image": `url("/weather/${asset}.webp")`,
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
  const asset = weatherAsset(condition, night);
  const wind = windMotion(weather?.wind_speed_10m ?? 0, weather?.wind_from_direction);
  const { rain, snow } = precipitation(condition, weather?.symbol_code);
  const hasMotion = asset !== null && (rain || snow || (asset !== "clear" && asset !== "night" && wind.direction !== null));
  const motionLabel = playing
    ? (en ? "Pause weather animation" : "Wstrzymaj animację pogody")
    : (en ? "Play weather animation" : "Włącz animację pogody");

  return (
    <div ref={card} className="now-card now-weather-card" data-theme={theme} data-dark={asset !== null}>
      {asset && <WeatherArt key={`${asset}-${night}`} asset={asset} condition={condition} symbol={weather?.symbol_code} night={night} wind={wind} moving={playing && visible} />}
      <h2>{en ? "Weather in Batumi" : "Pogoda w Batumi"}</h2>
      {weather ? <>
        <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
        <p>{weatherLabels[condition][en ? 1 : 0]}</p>
        <p className="now-wind">
          {wind.to !== null && <span className="weather-wind-arrow" style={{ rotate: `${wind.to}deg` }} aria-hidden="true">↑</span>}
          <span>
            <strong>{gale ? (en ? "Gale-force wind" : "Wiatr sztormowy") : (en ? "Wind" : "Wiatr")} {Math.round(weather.wind_speed_10m)} km/h</strong>
            <span className="now-wind-direction">
              {wind.calm ? (en ? "Calm" : "Cisza") : wind.cardinal && wind.direction !== null
                ? (en ? `From ${wind.cardinal[2]} (${wind.cardinal[0]} · ${Math.round(wind.direction) % 360}°)` : `Z ${wind.cardinal[1]} (${wind.cardinal[0]} · ${Math.round(wind.direction) % 360}°)`)
                : (en ? "Direction unavailable" : "Kierunek niedostępny")}
            </span>
          </span>
        </p>
        <small>{en ? "Data for" : "Dane na"} {new Intl.DateTimeFormat(en ? "en-GB" : "pl-PL", { timeZone: "Asia/Tbilisi", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (en ? " · refresh unavailable" : " · odświeżenie niedostępne")}</small>
      </> : <p role="status">{unavailable ? (en ? "Weather temporarily unavailable." : "Pogoda chwilowo niedostępna.") : (en ? "Loading weather…" : "Wczytywanie pogody…")}</p>}
      <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {en ? "Model forecast · refresh every 15 min" : "Prognoza modelowa · odświeżanie co 15 min"}{asset && <span className="weather-art-credit">{en ? "AI illustration" : "Tło ilustracyjne AI"}</span>}</small>
      {hasMotion && reduceMotion !== null && (
        <button className="weather-motion" type="button" title={motionLabel} aria-label={motionLabel} onClick={() => setMotionOverride(!playing)}>
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
