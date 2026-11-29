"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { galleryPhotos } from "@/lib/gallery";

const slides = galleryPhotos.filter((p) => p.hero);
const INTERVAL_MS = 6000;

export function HeroSlider({ children }: { children: ReactNode }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [touchX, setTouchX] = useState<number | null>(null);
  const n = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused, reduced, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <header
      className="hero hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
      role="region"
      aria-roledescription="karuzela"
      aria-label="Zdjęcia apartamentu"
    >
      <div className="hero-slides" aria-live={paused || reduced ? "polite" : "off"}>
        {slides.map((p, idx) => (
          <Image
            key={p.file}
            src={`/galeria/${p.file}`}
            alt={idx === i ? p.alt : ""}
            aria-hidden={idx !== i}
            width={p.width}
            height={p.height}
            sizes="100vw"
            priority={idx === 0}
            loading={idx === 0 ? undefined : "lazy"}
            className={idx === i ? "hero-slide hero-slide-on" : "hero-slide"}
          />
        ))}
      </div>
      {children}
      <div className="hero-controls">
        <button type="button" className="hero-arrow" aria-label="Poprzednie zdjęcie" onClick={() => go(-1)}>‹</button>
        <div className="hero-dots">
          {slides.map((p, idx) => (
            <button
              key={p.file}
              type="button"
              className="hero-dot"
              aria-label={`Zdjęcie ${idx + 1} z ${n}`}
              aria-current={idx === i ? "true" : undefined}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
        <button type="button" className="hero-arrow" aria-label="Następne zdjęcie" onClick={() => go(1)}>›</button>
      </div>
    </header>
  );
}
