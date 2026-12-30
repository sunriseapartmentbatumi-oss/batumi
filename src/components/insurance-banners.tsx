"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localizedInsuranceText } from "@/lib/insurance-copy";
import { insuranceProviders, INSURANCE_IMAGE_BASE, INSURANCE_ROTATION_MS } from "@/lib/insurance-banners";
import styles from "./insurance-banners.module.css";

function InsuranceBanner({ provider, locale, offset }: {
  provider: (typeof insuranceProviders)[number];
  locale: Locale;
  offset: number;
}) {
  const items = provider.images;
  const [index, setIndex] = useState(offset);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const syncRotation = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
      if (!paused && !hovered && !focused && !media.matches) {
        timer = window.setInterval(() => setIndex(current => (current + 1) % items.length), INSURANCE_ROTATION_MS);
      }
    };
    syncRotation();
    media.addEventListener("change", syncRotation);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      media.removeEventListener("change", syncRotation);
    };
  }, [paused, hovered, focused, items.length]);

  const go = (direction: number) => setIndex(current => (current + direction + items.length) % items.length);

  return (
    <article className={styles.card} aria-label={provider.name}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}>
      <a className={styles.offer} href={provider.url} target="_blank" rel="noopener noreferrer sponsored"
        aria-label={localizedInsuranceText(locale, "openCalculator", {name: provider.name})}>
        <div className={`${styles.banner} ${styles[provider.tone]}`} aria-hidden="true">
          {items.map((src, i) => (
            <Image key={src} src={INSURANCE_IMAGE_BASE + src} alt="" fill unoptimized
              sizes="(max-width: 719px) 100vw, (max-width: 1200px) 50vw, 600px"
              className={`${styles.slide} ${i === index ? styles.visible : ""}`}
              loading="lazy" />
          ))}
        </div>
        <div className={`${styles.action} ${styles[provider.tone]}`}>
          <span>{localizedInsuranceText(locale, "exploreInsurance", {name: provider.name})}</span>
          <span aria-hidden="true">↗</span>
        </div>
      </a>
      <div className={styles.footer}>
        <span className={styles.caption}>
          {provider.affiliate
            ? (localizedInsuranceText(locale, "partnerLink"))
            : (localizedInsuranceText(locale, "externalLink"))}
        </span>
        <div className={styles.controls}>
          <div className={styles.dots} aria-hidden="true">
            {items.map((_, i) => <span key={i} className={i === index ? styles.active : undefined} />)}
          </div>
          <button type="button" onClick={() => go(-1)}
            aria-label={localizedInsuranceText(locale, "previousBanner", {name: provider.name})}>‹</button>
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}
            aria-label={localizedInsuranceText(locale, "rotation", {name: provider.name, rotation: localizedInsuranceText(locale, paused ? "resume" : "pause")})}>
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button type="button" onClick={() => go(1)}
            aria-label={localizedInsuranceText(locale, "nextBanner", {name: provider.name})}>›</button>
        </div>
      </div>
    </article>
  );
}

export function InsuranceBanners({ locale }: { locale: Locale }) {
  return (
    <>
      <div className={styles.grid} aria-label={localizedInsuranceText(locale, "calculatorGroup")}>
        {insuranceProviders.map((provider, i) => <InsuranceBanner key={provider.name} provider={provider} locale={locale} offset={i} />)}
      </div>
      <p className={styles.note}>
        {localizedInsuranceText(locale, "bannerNote")}
      </p>
    </>
  );
}
