"use client";

import { memo, useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { createGlobeRenderer, GLOBE_ROTATION_MS, GLOBE_SIZE } from "@/lib/earth-globe";
import { getUi, type Locale } from "@/lib/i18n";
import { RoomTour } from "./room-tour";

const FRAME_INTERVAL = 1000 / 24;
const EARTH_SOURCE = "https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/";

export const GlobeTour = memo(function GlobeTour({ locale }: { locale: Locale }) {
  const ui = getUi(locale).tourGlobe;
  const titleId = useId();
  const linkRef = useRef<HTMLAnchorElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof createGlobeRenderer> | null>(null);
  const elapsed = useRef(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [available, setAvailable] = useState(true);
  const playing = playOverride ?? reduceMotion === false;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(preference.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    preference.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);

    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (observer && canvasRef.current) observer.observe(canvasRef.current);
    else setInView(true);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !available || !playing || !inView || !pageVisible || dialogOpen) return;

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
  }, [available, playing, inView, pageVisible, dialogOpen]);

  function openTour(event: MouseEvent<HTMLAnchorElement>) {
    const dialog = dialogRef.current;
    if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    setDialogOpen(true);
  }

  return (
    <div className="now-globe">
      <a ref={linkRef} href="#pokoje" className="globe-tour-link" aria-haspopup="dialog" onClick={openTour}>
        <span className="globe-disc" aria-hidden="true">
          <canvas ref={canvasRef} width={GLOBE_SIZE} height={GLOBE_SIZE} className={hasFrame ? "globe-live" : undefined} />
        </span>
        <span className="globe-link-label">{ui.open}</span>
      </a>
      {available && reduceMotion !== null && (
        <button
          className="globe-motion"
          type="button"
          aria-label={playing ? ui.pause : ui.play}
          title={playing ? ui.pause : ui.play}
          onClick={() => setPlayOverride(!playing)}
        >
          <span className={playing ? "motion-icon-pause" : "motion-icon-play"} aria-hidden="true" />
        </button>
      )}
      <small className="globe-credit">{ui.credit} <a href={EARTH_SOURCE}>NASA</a></small>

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
          <h2 id={titleId}>{ui.title}</h2>
          <button type="button" className="globe-dialog-close" onClick={() => dialogRef.current?.close()} aria-label={ui.close} autoFocus>×</button>
        </header>
        {dialogOpen && <RoomTour locale={locale} />}
      </dialog>
    </div>
  );
});
