"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { insuranceProviders, INSURANCE_IMAGE_BASE, INSURANCE_ROTATION_MS } from "@/lib/insurance-banners";
import styles from "./insurance-banners.module.css";

function InsuranceBanner({ provider, locale, offset }: {
  provider: (typeof insuranceProviders)[number];
  locale: Locale;
  offset: number;
}) {
  const en = (locale !== "pl" && locale !== "ru");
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
        aria-label={locale === "ru" ? `Открыть калькулятор туристической страховки ${provider.name} (новая вкладка, на польском)` : en ? `Open ${provider.name} travel insurance calculator (new tab, in Polish)` : `Otwórz kalkulator ubezpieczenia turystycznego ${provider.name} (nowa karta)`}>
        <div className={`${styles.banner} ${styles[provider.tone]}`} aria-hidden="true">
          {items.map((src, i) => (
            <Image key={src} src={INSURANCE_IMAGE_BASE + src} alt="" fill unoptimized
              sizes="(max-width: 719px) 100vw, (max-width: 1200px) 50vw, 600px"
              className={`${styles.slide} ${i === index ? styles.visible : ""}`}
              loading="lazy" />
          ))}
        </div>
        <div className={`${styles.action} ${styles[provider.tone]}`}>
          <span>{locale === "ru" ? `Посмотреть предложение ${provider.name}` : en ? `Explore ${provider.name} insurance` : `Sprawdź ofertę ${provider.name}`}</span>
          <span aria-hidden="true">↗</span>
        </div>
      </a>
      <div className={styles.footer}>
        <span className={styles.caption}>
          {provider.affiliate
            ? (locale === "ru" ? "Партнёрская ссылка · калькулятор на польском" : en ? "Partner link · Polish calculator" : "Link partnerski · kalkulator")
            : (locale === "ru" ? "Внешняя ссылка · калькулятор на польском" : en ? "External link · Polish calculator" : "Link zewnętrzny · kalkulator")}
        </span>
        <div className={styles.controls}>
          <div className={styles.dots} aria-hidden="true">
            {items.map((_, i) => <span key={i} className={i === index ? styles.active : undefined} />)}
          </div>
          <button type="button" onClick={() => go(-1)}
            aria-label={locale === "ru" ? `${provider.name}: предыдущий баннер` : en ? `${provider.name}: previous banner` : `${provider.name}: poprzedni baner`}>‹</button>
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}
            aria-label={locale === "ru" ? `${provider.name}: ${paused ? "возобновить" : "приостановить"} автоматическую смену` : en
              ? `${provider.name}: ${paused ? "resume" : "pause"} automatic rotation`
              : `${provider.name}: ${paused ? "wznów" : "wstrzymaj"} automatyczną zmianę`}>
            {paused ? "▶" : "Ⅱ"}
          </button>
          <button type="button" onClick={() => go(1)}
            aria-label={locale === "ru" ? `${provider.name}: следующий баннер` : en ? `${provider.name}: next banner` : `${provider.name}: następny baner`}>›</button>
        </div>
      </div>
    </article>
  );
}

export function InsuranceBanners({ locale }: { locale: Locale }) {
  const en = (locale !== "pl" && locale !== "ru");
  return (
    <>
      <div className={styles.grid} aria-label={locale === "ru" ? "Калькуляторы туристического страхования" : en ? "Travel insurance calculators" : "Kalkulatory ubezpieczeń podróżnych"}>
        {insuranceProviders.map((provider, i) => <InsuranceBanner key={provider.name} provider={provider} locale={locale} offset={i} />)}
      </div>
      <p className={styles.note}>
        {locale === "ru" ? "Иллюстративные изображения. Полис приобретается самостоятельно на внешнем сайте страховщика. Перед покупкой проверьте покрытие в Грузии, лимиты и язык документа. Ссылки предоставлены хозяином апартамента." : en
          ? "Illustrative images. Policies are purchased independently on insurers’ external websites. Before purchase, check coverage for Georgia, the policy limits and the language of the document. Calculator links are provided by the apartment owner."
          : "Grafiki ilustracyjne. Polisę kupujesz samodzielnie w zewnętrznym serwisie ubezpieczyciela. Przed zakupem sprawdź zakres ochrony dla Gruzji, sumę ubezpieczenia oraz język dokumentu. Linki do kalkulatorów przekazał właściciel apartamentu."}
      </p>
    </>
  );
}
