"use client";

import Image from "next/image";
import { memo, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createGlobeRenderer, GLOBE_ROTATION_MS, GLOBE_SIZE } from "@/lib/earth-globe";
import type { Locale } from "@/lib/i18n";
import { visualText } from "@/lib/visual-translations";
import { tileText } from "@/lib/home-tile-copy";

const FRAME_INTERVAL = 1000 / 24;
const EARTH_SOURCE = "https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/";

function useMotionPreference() {
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  return reduceMotion;
}

export const EarthGlobe = memo(function EarthGlobe({ locale }: { locale: Locale }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof createGlobeRenderer> | null>(null);
  const elapsed = useRef(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const reduceMotion = useMotionPreference();
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [available, setAvailable] = useState(true);
  const playing = playOverride ?? reduceMotion === false;

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);

    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (observer && canvasRef.current) observer.observe(canvasRef.current);
    else setInView(true);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !available || !playing || !inView || !pageVisible) return;

    let active = true;
    let request = 0;
    let started: number | undefined;
    renderer.current ??= createGlobeRenderer(canvas);
    void renderer.current.then((draw) => {
      if (!active) return;
      const initial = elapsed.current;
      const start = performance.now();
      started = start;
      let lastFrame = start;
      draw(initial);
      setHasFrame(true);
      const tick = (now: number) => {
        if (now - lastFrame >= FRAME_INTERVAL) {
          draw(initial + now - start);
          lastFrame = now;
        }
        request = requestAnimationFrame(tick);
      };
      request = requestAnimationFrame(tick);
    }).catch(() => {
      if (active) setAvailable(false);
    });
    return () => {
      active = false;
      cancelAnimationFrame(request);
      if (started !== undefined) elapsed.current = (elapsed.current + performance.now() - started) % GLOBE_ROTATION_MS;
    };
  }, [available, playing, inView, pageVisible]);

  return (
    <div className="clock-earth">
      <span className="globe-disc" aria-hidden="true">
        <canvas ref={canvasRef} width={GLOBE_SIZE} height={GLOBE_SIZE} className={hasFrame ? "globe-live" : undefined} />
      </span>
      <div className="clock-earth-controls">
        <small className="globe-credit">{visualText(locale,"earthCredit")} <a href={EARTH_SOURCE}>NASA</a></small>
        {available && reduceMotion !== null && (
          <button
            className="globe-motion"
            type="button"
            aria-label={playing ? visualText(locale,"pauseEarth") : visualText(locale,"playEarth")}
            title={playing ? visualText(locale,"pauseEarth") : visualText(locale,"playEarth")}
            onClick={() => setPlayOverride(!playing)}
          >
            <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
});

// Ilustracja na podstawie rzutu przekazanego przez właściciela, nie dokumentacja techniczna.
const planCaption: Record<Locale, string> = {
  pl: "Wizualizacja AI · poglądowa", en: "AI illustration · not to scale", ru: "Иллюстрация ИИ · не в масштабе",
  uk: "Ілюстрація ШІ · не в масштабі", ka: "AI ილუსტრაცია · არა მასშტაბში", es: "Ilustración IA · sin escala",
  tr: "Yapay zekâ görseli · ölçeksiz", ar: "رسم بالذكاء الاصطناعي · غير مقيّس", he: "המחשת AI · לא בקנה מידה", de: "KI-Illustration · nicht maßstabsgetreu",
  fr: "Illustration IA · non à l’échelle", ja: "AIイラスト・縮尺なし", zh: "AI 插图 · 非按比例",
  nb: "KI-illustrasjon · ikke i målestokk",
};

export const ApartmentTour = memo(function ApartmentTour({ locale }: { locale: Locale }) {
  const titleId = useId();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const reduceMotion = useMotionPreference();
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const playing = playOverride ?? reduceMotion === false;

  function openTour(event: MouseEvent<HTMLAnchorElement>) {
    const dialog = dialogRef.current;
    if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    setDialogOpen(true);
    // Uruchom w obsłudze kliknięcia, żeby zachować gest użytkownika w Safari.
    void movie.current?.play().catch(() => { /* Dostępne są natywne kontrolki. */ });
  }

  return (
    <div className="now-apartment-tour">
      <a ref={linkRef} href="/apartment-tour/inside.mp4" className="globe-tour-link" aria-haspopup="dialog" onClick={openTour}>
        <span className={playing && !dialogOpen ? "apartment-plan-stage plan-playing" : "apartment-plan-stage"} aria-hidden="true">
          <Image className="apartment-plan-image" src="/sunrise-media/apartment-tour/architectural-plan.webp?v=20270102-50" alt="" width={640} height={640} sizes="(max-width: 960px) 260px, 220px" />
        </span>
        <span className="globe-link-label">{visualText(locale,"openTour")}</span>
        <span className="apartment-tour-note">{planCaption[locale]}</span>
        <span className="apartment-tour-arrow" aria-hidden="true">↗</span>
      </a>
      {reduceMotion !== null && (
        <button
          className="globe-motion apartment-plan-motion"
          type="button"
          aria-label={visualText(locale, playing ? "pausePlan" : "playPlan")}
          title={visualText(locale, playing ? "pausePlan" : "playPlan")}
          onClick={() => setPlayOverride(!playing)}
        >
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}

      <dialog
        ref={dialogRef}
        className="globe-tour-dialog"
        aria-labelledby={titleId}
        onClose={() => {
          const video = movie.current;
          if (video) {
            video.pause();
            video.currentTime = 0;
          }
          setDialogOpen(false);
          linkRef.current?.focus({ preventScroll: true });
        }}
      >
        <header className="globe-dialog-header">
          <h2 id={titleId}>{tileText(locale,"videoTitle")} · 2:16</h2>
          <button type="button" className="globe-dialog-close" onClick={() => dialogRef.current?.close()} aria-label={visualText(locale,"closeTour")} autoFocus>×</button>
        </header>
        <video ref={movie} controls playsInline preload="none" poster="/sunrise-media/apartment-tour/inside.webp?v=20270102-50"
          aria-label={tileText(locale,"videoLabel")} src="/apartment-tour/inside.mp4" />
        <a className="walk-direct" href="/apartment-tour/inside.mp4" target="_blank" rel="noopener noreferrer">
          {tileText(locale,"separateVideo")}
        </a>
      </dialog>
    </div>
  );
});
