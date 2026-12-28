"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import styles from "./insurance-banners.module.css";

const providers = [
  { name: "Allianz", tone: "blue" },
  { name: "Generali", tone: "red" },
] as const;

const slides = {
  pl: [
    { eyebrow: "Podróż do Gruzji", title: "Zaplanuj swoje ubezpieczenie" },
    { eyebrow: "Zanim wyruszysz", title: "Przygotuj polisę na cały pobyt" },
    { eyebrow: "Dokumenty podróżne", title: "Sprawdź zakres i język polisy" },
  ],
  en: [
    { eyebrow: "Travelling to Georgia", title: "Plan your travel insurance" },
    { eyebrow: "Before you depart", title: "Arrange cover for your entire stay" },
    { eyebrow: "Travel documents", title: "Check cover and policy language" },
  ],
};

function InsuranceBanner({ provider, locale, offset }: {
  provider: (typeof providers)[number];
  locale: Locale;
  offset: number;
}) {
  const en = locale === "en";
  const items = slides[locale];
  const [index, setIndex] = useState(offset);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || hovered || focused || media.matches) return;
    const advance = () => setIndex(current => (current + 1) % items.length);
    let timer: number | undefined = window.setInterval(advance, 7000);
    const stopMotion = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = media.matches ? undefined : window.setInterval(advance, 7000);
    };
    media.addEventListener("change", stopMotion);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      media.removeEventListener("change", stopMotion);
    };
  }, [paused, hovered, focused, items.length]);

  const slide = items[index];
  return (
    <article className={styles.card} aria-label={provider.name}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}>
      <div className={`${styles.banner} ${styles[provider.tone]}`}>
        <div className={styles.name}>{provider.name}</div>
        <div className={styles.slide} key={index} aria-live="off">
          <span>{slide.eyebrow}</span>
          <strong>{slide.title}</strong>
        </div>
      </div>
      <div className={styles.footer}>
        <span>{en ? "Banner preview · purchase link coming later" : "Podgląd banera · link zakupu w przygotowaniu"}</span>
        <div className={styles.controls}>
          <div className={styles.dots} aria-hidden="true">
            {items.map((_, i) => <span key={i} className={i === index ? styles.active : undefined} />)}
          </div>
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}
            aria-label={en ? `${provider.name}: pause automatic rotation` : `${provider.name}: wstrzymaj automatyczną zmianę`}>
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button type="button" onClick={() => setIndex(current => (current + 1) % items.length)}
            aria-label={en ? `${provider.name}: next banner` : `${provider.name}: następny baner`}>›</button>
        </div>
      </div>
    </article>
  );
}

export function InsuranceBanners({ locale }: { locale: Locale }) {
  return (
    <div className={styles.grid} aria-label={locale === "en" ? "Insurer banner previews" : "Podgląd banerów ubezpieczycieli"}>
      {providers.map((provider, i) => <InsuranceBanner key={provider.name} provider={provider} locale={locale} offset={i} />)}
    </div>
  );
}
