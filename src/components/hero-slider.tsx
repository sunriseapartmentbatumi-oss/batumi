"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { getHeroArt, heroControls, heroIsPaused, nextHeroIndex } from "@/lib/hero-art";
import { AmbientMusic } from "./ambient-music";
import { getUi, routePath, type Locale } from "@/lib/i18n";

const INTERVAL_MS = 6000;

export function HeroSlider({ children, locale }: { children: ReactNode; locale: Locale }) {
  const slides = getHeroArt(locale);
  const ui = getUi(locale).hero;
  const [i, setI] = useState(0);
  const labels = heroControls[locale];
  // null respects the system preference until the visitor explicitly chooses playback.
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(true);
  const [touchX, setTouchX] = useState<number | null>(null);
  const n = slides.length;
  const isPaused = heroIsPaused(manualPause, reduced);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", on);
      return () => mq.removeEventListener("change", on);
    }
    // Older Safari uses the legacy MediaQueryList API.
    mq.addListener(on);
    return () => mq.removeListener(on);
  }, []);

  useEffect(() => {
    if (isPaused || n < 2) return;
    // Give each newly selected slide a full interval, including manual navigation.
    const t = setTimeout(() => setI((v) => nextHeroIndex(v, 1, n)), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [isPaused, i, n]);

  const go = (d: number) => setI((v) => nextHeroIndex(v, d, n));
  const onArrowKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    go(e.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <>
    <header
      className="hero hero-slider"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchCancel={() => setTouchX(null)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
      role="region"
      aria-roledescription={labels.role}
      aria-label={labels.label}
    >
      <div className="hero-slides" aria-live={isPaused ? "polite" : "off"}>
        {slides.map((p, idx) => (
          <picture key={p.file}>
            {p.portrait && (
              <source
                media="(max-width: 560px), (max-aspect-ratio: 9/10)"
                srcSet={`/batumi-ai/${p.portrait}`}
                width={941}
                height={1672}
              />
            )}
            <Image
              src={`/batumi-ai/${p.file}`}
              alt={idx === i ? p.alt : ""}
              aria-hidden={idx !== i}
              width={p.width}
              height={p.height}
              sizes="100vw"
              priority={idx === 0}
              loading={idx === 0 ? undefined : "lazy"}
              className={idx === i ? "hero-slide hero-slide-on" : "hero-slide"}
            />
          </picture>
        ))}
      </div>
      <div className="hero-caption" role="region" aria-label={locale === "ru" ? "Об апартаменте" : locale !== "pl" ? "About the apartment" : "O apartamencie"}><p className="hero-art-notice">{i === 0 ? (locale === "ru" ? "Иллюстрация ИИ · художественное видение будущего Батуми" : locale !== "pl" ? "AI illustration · artistic vision of future Batumi" : "Ilustracja AI · artystyczna wizja przyszłości Batumi") : (locale === "ru" ? "Иллюстрации ИИ Батуми · не вид из апартамента" : locale !== "pl" ? "AI illustrations of Batumi · not views from the apartment" : "Ilustracje AI Batumi · to nie widok z apartamentu")}</p>{children}</div>
    </header>
    <div className="hero-toolbar">
      <p className="hero-credit">{locale === "ru" ? "Художественные иллюстрации ИИ, вдохновлённые Батуми, — не документальные фотографии" : locale !== "pl" ? "Artistic AI illustrations inspired by Batumi — not documentary photographs" : "Artystyczne ilustracje AI inspirowane Batumi — nie fotografie dokumentalne"}{" · "}<Link href={routePath("photos", locale)}>{ui.attribution}</Link></p>
      <AmbientMusic locale={locale} />
      <div className="hero-controls" dir="ltr" onKeyDown={onArrowKey}>
        <button type="button" className="hero-arrow" aria-label={labels.prev} onClick={() => go(-1)}>‹</button>
        <button type="button" dir="auto" className="hero-pause" onClick={() => setManualPause(!isPaused)}>{isPaused ? labels.play : labels.pause}</button>
        <div className="hero-dots">
          {slides.map((p, idx) => (
            <button
              key={p.file}
              type="button"
              className="hero-dot"
              aria-label={`${labels.slide} ${idx + 1}/${n}`}
              aria-current={idx === i ? "true" : undefined}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
        <button type="button" className="hero-arrow" aria-label={labels.next} onClick={() => go(1)}>›</button>
      </div>
    </div>
    </>
  );
}
