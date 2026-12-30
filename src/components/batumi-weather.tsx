"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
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

const forecastLabels: Record<Condition, readonly [string, string, string]> = {
  clear: ["Słonecznie", "Sunny", "Солнечно"],
  fair: ["Przeważnie pogodnie", "Mostly clear", "Преимущественно ясно"],
  partly: ["Częściowe chmury", "Partly cloudy", "Переменная облачность"],
  cloudy: ["Pochmurno", "Cloudy", "Облачно"],
  fog: ["Mgła", "Fog", "Туман"],
  drizzle: ["Możliwa mżawka", "Possible drizzle", "Возможна морось"],
  freezing: ["Możliwe marznące opady", "Possible freezing rain", "Возможны замерзающие осадки"],
  rain: ["Możliwy deszcz", "Possible rain", "Возможен дождь"],
  snow: ["Możliwy śnieg", "Possible snow", "Возможен снег"],
  sleet: ["Możliwy deszcz ze śniegiem", "Possible sleet", "Возможен дождь со снегом"],
  thunder: ["Możliwa burza", "Possible thunder", "Возможна гроза"],
  unknown: ["Brak opisu", "No description", "Нет описания"],
};

function ForecastDays({ daily, today, locale, en, unavailable }: {
  daily?: WeatherForecastDay[]; today?: string; locale: Locale; en: boolean; unavailable: boolean;
}) {
  const dates = today ? followingDates(today) : [];
  const weekday = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : en ? "en-GB" : "pl-PL", { weekday: "short", timeZone: "UTC" });
  const calendar = new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : en ? "en-GB" : "pl-PL", { day: "2-digit", month: "2-digit", timeZone: "UTC" });

  return (
    <section className="now-forecast" aria-label={locale === "ru" ? "Прогноз погоды на три дня" : en ? "Three-day weather forecast" : "Prognoza pogody na 3 dni"}>
      <h3>{locale === "ru" ? "Ближайшие 3 дня" : en ? "Next 3 days" : "Najbliższe 3 dni"}</h3>
      {dates.length === 0 ? <p>{locale === "ru" ? "Загрузка прогноза…" : en ? "Loading forecast…" : "Wczytywanie prognozy…"}</p> : (
        <>
          <ul className="now-forecast-days">
            {dates.map((date, index) => {
              const day = Array.isArray(daily) ? daily.find(item => item.date === date) : undefined;
              const valid = day && Number.isFinite(day.temperature_min) && Number.isFinite(day.temperature_max)
                && day.temperature_min <= day.temperature_max;
              const condition = valid && day && Object.hasOwn(forecastLabels, day.condition) ? day.condition : "unknown";
              const asset = valid ? weatherAsset(condition, false) : null;
              const style = asset ? { "--forecast-image": `url("/weather/${asset}.webp")` } as CSSProperties : undefined;
              const dayDate = new Date(`${date}T12:00:00Z`);
              return (
                <li key={date} className="forecast-day" data-art={asset !== null} style={style}>
                  <time dateTime={date} className="forecast-date">
                    <strong>{index === 0 ? (locale === "ru" ? "Завтра" : en ? "Tomorrow" : "Jutro") : weekday.format(dayDate)}</strong>
                    <span>{calendar.format(dayDate)}</span>
                  </time>
                  {valid && day ? <>
                    <span className="forecast-condition">{forecastLabels[condition][locale === "ru" ? 2 : en ? 1 : 0]}</span>
                    <span className="forecast-temperatures">
                      <span><small>{locale === "ru" ? "Мин." : en ? "Low" : "Min."}</small><strong>{Math.round(day.temperature_min)}°</strong></span>
                      <span><small>{locale === "ru" ? "Макс." : en ? "High" : "Maks."}</small><strong>{Math.round(day.temperature_max)}°</strong></span>
                    </span>
                  </> : <span className="forecast-no-data">{unavailable ? (locale === "ru" ? "Недоступно" : en ? "Unavailable" : "Niedostępna") : daily ? (locale === "ru" ? "Нет данных" : en ? "No data" : "Brak danych") : (locale === "ru" ? "Загрузка…" : en ? "Loading…" : "Wczytywanie…")}</span>}
                </li>
              );
            })}
          </ul>
          {daily && daily.length > 0 && <small className="forecast-note">{locale === "ru" ? "Температура: диапазон значений прогноза (°C)." : en ? "Temperatures: range of forecast samples (°C)." : "Temperatury: zakres z próbek prognozy (°C)."}</small>}
        </>
      )}
    </section>
  );
}

export const BatumiWeather = memo(function BatumiWeather({ weather, unavailable, night, locale, today }: {
  weather: Weather | null; unavailable: boolean; night: boolean; locale: Locale; today?: string;
}) {
  const card = useRef<HTMLDivElement>(null);
  const en = (locale !== "pl" && locale !== "ru");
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
    ? (locale === "ru" ? "Остановить анимацию погоды" : en ? "Pause weather animation" : "Wstrzymaj animację pogody")
    : (locale === "ru" ? "Включить анимацию погоды" : en ? "Play weather animation" : "Włącz animację pogody");

  return (
    <div ref={card} className="now-card now-weather-card" data-theme={theme} data-dark={asset !== null}>
      {asset && <WeatherArt key={`${asset}-${night}`} asset={asset} condition={condition} symbol={weather?.symbol_code} night={night} wind={wind} moving={playing && visible} />}
      <h2>{locale === "ru" ? "Погода в Батуми" : en ? "Weather in Batumi" : "Pogoda w Batumi"}</h2>
      {weather ? <>
        <strong className="now-temperature">{Math.round(weather.temperature_2m)}°C</strong>
        <p>{weatherLabels[condition][locale === "ru" ? 2 : en ? 1 : 0]}</p>
        <p className="now-wind">
          {wind.to !== null && <span className="weather-wind-arrow" style={{ rotate: `${wind.to}deg` }} aria-hidden="true">↑</span>}
          <span>
            <strong>{gale ? (locale === "ru" ? "Штормовой ветер" : en ? "Gale-force wind" : "Wiatr sztormowy") : (locale === "ru" ? "Ветер" : en ? "Wind" : "Wiatr")} {Math.round(weather.wind_speed_10m)} km/h</strong>
            <span className="now-wind-direction">
              {wind.calm ? (locale === "ru" ? "Штиль" : en ? "Calm" : "Cisza") : wind.cardinal && wind.direction !== null
                ? (locale === "ru" ? `С направления ${wind.cardinal[0]} (${Math.round(wind.direction) % 360}°)` : en ? `From ${wind.cardinal[2]} (${wind.cardinal[0]} · ${Math.round(wind.direction) % 360}°)` : `Z ${wind.cardinal[1]} (${wind.cardinal[0]} · ${Math.round(wind.direction) % 360}°)`)
                : (locale === "ru" ? "Направление недоступно" : en ? "Direction unavailable" : "Kierunek niedostępny")}
            </span>
          </span>
        </p>
        <small>{locale === "ru" ? "Данные на" : en ? "Data for" : "Dane na"} {new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : en ? "en-GB" : "pl-PL", { timeZone: "Asia/Tbilisi", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(weather.time * 1000))}{unavailable && (locale === "ru" ? " · обновление недоступно" : en ? " · refresh unavailable" : " · odświeżenie niedostępne")}</small>
      </> : <p role="status">{unavailable ? (locale === "ru" ? "Погода временно недоступна." : en ? "Weather temporarily unavailable." : "Pogoda chwilowo niedostępna.") : (locale === "ru" ? "Загрузка погоды…" : en ? "Loading weather…" : "Wczytywanie pogody…")}</p>}
      <ForecastDays daily={weather ? weather.daily ?? [] : undefined} today={today} locale={locale} en={en} unavailable={unavailable} />
      <small className="now-source"><a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · {locale === "ru" ? "Модельный прогноз · обновление каждые 15 мин" : en ? "Model forecast · refresh every 15 min" : "Prognoza modelowa · odświeżanie co 15 min"}{(asset || weather?.daily?.length) ? <span className="weather-art-credit">{locale === "ru" ? "Иллюстрации ИИ" : en ? "AI illustrations" : "Tła ilustracyjne AI"}</span> : null}</small>
      {hasMotion && reduceMotion !== null && (
        <button className="weather-motion" type="button" title={motionLabel} aria-label={motionLabel} onClick={() => setMotionOverride(!playing)}>
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
