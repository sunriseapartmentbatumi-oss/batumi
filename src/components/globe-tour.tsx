"use client";

import { memo, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createGlobeRenderer, GLOBE_ROTATION_MS, GLOBE_SIZE } from "@/lib/earth-globe";
import type { Locale } from "@/lib/i18n";
import { visualText } from "@/lib/visual-translations";
import { RoomTour } from "./room-tour";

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

// Etykiety sterowania nową, poglądową animacją w każdym języku strony.
const cubeMotion: Record<Locale, readonly [pause: string, play: string]> = {
  pl: ["Wstrzymaj obrót sześcianu", "Włącz obrót sześcianu"],
  en: ["Pause cube rotation", "Start cube rotation"],
  ru: ["Остановить вращение куба", "Запустить вращение куба"],
  uk: ["Призупинити обертання куба", "Увімкнути обертання куба"],
  ka: ["კუბის ბრუნვის შეჩერება", "კუბის ბრუნვის დაწყება"],
  es: ["Pausar la rotación del cubo", "Iniciar la rotación del cubo"],
  tr: ["Küpün dönüşünü duraklat", "Küpün dönüşünü başlat"],
  ar: ["إيقاف دوران المكعب مؤقتًا", "بدء دوران المكعب"],
  he: ["השהיית סיבוב הקובייה", "הפעלת סיבוב הקובייה"],
  de: ["Würfeldrehung pausieren", "Würfeldrehung starten"],
};

function ApartmentCube({ playing }: { playing: boolean }) {
  // Metafora architektoniczna, nie rzut rzeczywistego apartamentu.
  return (
    <span className="cube-stage" aria-hidden="true">
      <span className="apartment-cube" data-playing={playing}>
        <span className="cube-face cube-roof">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="7" y="7" width="86" height="86" rx="3" fill="#efe9d9" stroke="#315164" strokeWidth="2.5" />
            <path d="M56 8v28m0 12v45M7 56h30m12 0h44" stroke="#315164" strokeWidth="2.5" />
            <rect x="13" y="14" width="33" height="30" rx="3" fill="#bdcbd0" stroke="#496878" strokeWidth="1.8" />
            <path d="M17 19h12v10H17zm16 0h9v10h-9z" fill="#fdf9f0" />
            <path d="M14 37h30" stroke="#557485" strokeWidth="1.5" />
            <rect x="65" y="14" width="21" height="29" rx="3" fill="#d2b88b" stroke="#88734e" strokeWidth="1.4" />
            <path d="M68 20h15m-15 7h15m-15 7h15" stroke="#fdf9f0" strokeWidth="1.5" />
            <rect x="15" y="67" width="27" height="17" rx="3" fill="#b9ccce" stroke="#557485" strokeWidth="1.5" />
            <path d="M20 70v11m16-11v11" stroke="#f8f6ec" strokeWidth="1.5" />
            <circle cx="74" cy="72" r="13" fill="#d9c19a" stroke="#8d7651" strokeWidth="1.4" />
            <path d="M65 72h18m-9-9v18" stroke="#fbf8ee" strokeWidth="1.4" />
          </svg>
        </span>
        <span className="cube-face cube-front">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="9" y="14" width="51" height="48" rx="2" fill="#dce8e7" stroke="#bcdbc9" strokeWidth="2" />
            <path d="M34.5 15v46m-25-24h50" stroke="#547683" strokeWidth="2" />
            <path d="M16 53l12-10 9 5 15-18" stroke="#fbf7ef" strokeWidth="3" opacity=".8" />
            <rect x="67" y="29" width="25" height="62" rx="2" fill="#c6a978" stroke="#f3e7d2" strokeWidth="2" />
            <circle cx="85" cy="62" r="2" fill="#4a584f" />
            <path d="M10 78h51M10 86h51" stroke="#d7bf96" strokeWidth="2" />
          </svg>
        </span>
        <span className="cube-face cube-right">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="16" width="76" height="56" rx="2" fill="#cce0df" stroke="#f5ecda" strokeWidth="2" />
            <path d="M37 17v54m26-54v54M13 44h74" stroke="#5d7c88" strokeWidth="2" />
            <path d="M16 80h68m-68 7h68" stroke="#c5a77c" strokeWidth="2" />
          </svg>
        </span>
        <span className="cube-face cube-back" />
        <span className="cube-face cube-left" />
        <span className="cube-face cube-bottom" />
      </span>
    </span>
  );
}

export const ApartmentTour = memo(function ApartmentTour({ locale }: { locale: Locale }) {
  const titleId = useId();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const reduceMotion = useMotionPreference();
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const playing = playOverride ?? reduceMotion === false;
  const motionLabel = cubeMotion[locale][playing ? 0 : 1];

  function openTour(event: MouseEvent<HTMLAnchorElement>) {
    const dialog = dialogRef.current;
    if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    setDialogOpen(true);
  }

  return (
    <div className="now-apartment-tour">
      <a ref={linkRef} href="#pokoje" className="globe-tour-link" aria-haspopup="dialog" onClick={openTour}>
        <ApartmentCube playing={playing && !dialogOpen} />
        <span className="globe-link-label">{visualText(locale,"openTour")}</span>
      </a>
      {reduceMotion !== null && (
        <button
          type="button"
          className="globe-motion cube-motion"
          aria-label={motionLabel}
          title={motionLabel}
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
          setDialogOpen(false);
          linkRef.current?.focus({ preventScroll: true });
        }}
      >
        <header className="globe-dialog-header">
          <h2 id={titleId}>{visualText(locale,"tourTitle")}</h2>
          <button type="button" className="globe-dialog-close" onClick={() => dialogRef.current?.close()} aria-label={visualText(locale,"closeTour")} autoFocus>×</button>
        </header>
        {dialogOpen && <RoomTour locale={locale} />}
      </dialog>
    </div>
  );
});
