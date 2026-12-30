"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { getGalleryPhotos, galleryStep } from "@/lib/gallery";
import { getUi, type Locale } from "@/lib/i18n";

export function Gallery({ locale }: { locale: Locale }) {
  const photos = getGalleryPhotos(locale);
  const ui = getUi(locale).gallery;
  const en = (locale !== "pl" && locale !== "ru");
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipeUntil = useRef(0);
  const n = photos.length;
  const current = photos[active];

  const go = useCallback((direction: number) => setActive(i => galleryStep(i, direction, n)), [n]);

  useEffect(() => {
    const scroller = strip.current;
    const target = scroller?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!scroller || !target) return;
    const outer = scroller.getBoundingClientRect();
    const inner = target.getBoundingClientRect();
    if (inner.left < outer.left + 12 || inner.right > outer.right - 12) {
      scroller.scrollTo({
        left: scroller.scrollLeft + inner.left - outer.left + (inner.width - outer.width) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [active]);

  useEffect(() => {
    if (!expanded) return;
    const element = dialog.current;
    if (!element) return;
    if (!element.open) element.showModal();
    closeButton.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = originalOverflow;
    };
  }, [expanded]);

  function close() {
    setExpanded(false);
    if (dialog.current?.open) dialog.current.close();
    zoom.current?.focus();
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    }
  }
  function touchStart(e: TouchEvent) {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
  function touchEnd(e: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      swipeUntil.current = Date.now() + 450;
      go(dx < 0 ? 1 : -1);
    }
  }

  if (!current) return null;
  return (
    <div className="gallery-viewer" aria-label={locale === "ru" ? "Фотогалерея апартамента" : en ? "Apartment photo gallery" : "Galeria zdjęć apartamentu"} onKeyDown={onKey}>
      <figure className="gallery-feature">
        <div className="gallery-stage" onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { touch.current = null; }}>
          <button type="button" ref={zoom} className="gallery-main-photo" aria-label={ui.zoom(active + 1, n, current.alt)} onClick={() => {
            if (Date.now() >= swipeUntil.current) setExpanded(true);
          }}>
            <Image key={current.file} src={`/galeria-retusz/${current.file}`} alt={current.alt} width={current.width} height={current.height} sizes="(min-width: 1240px) 1160px, calc(100vw - 40px)" />
            <span className="gallery-enlarge" aria-hidden="true">⤢ <span>{locale === "ru" ? "Увеличить" : en ? "Enlarge" : "Powiększ"}</span></span>
          </button>
          {n > 1 && <>
            <button type="button" className="gallery-arrow gallery-prev" aria-label={ui.prev} onClick={() => go(-1)}>‹</button>
            <button type="button" className="gallery-arrow gallery-next" aria-label={ui.next} onClick={() => go(1)}>›</button>
          </>}
          <span className="gallery-count" aria-hidden="true">{active + 1} / {n}</span>
        </div>
        <figcaption className="gallery-caption" aria-live="polite">
          <span>{current.alt}</span>
          <span className="gallery-caption-count">{active + 1} / {n}</span>
        </figcaption>
      </figure>

      <div className="gallery-film-scroll" ref={strip} role="region" aria-label={locale === "ru" ? "Фотолента — все фотографии" : en ? "Filmstrip – all photos" : "Klisza filmowa – wszystkie zdjęcia"}>
        <ul className="gallery-filmstrip">
          {photos.map((p, index) => (
            <li key={p.file}>
              <button type="button" className="gallery-frame" aria-pressed={index === active}
                aria-label={locale === "ru" ? `Показать фотографию ${index + 1} из ${n}: ${p.alt}` : en ? `Show photo ${index + 1} of ${n}: ${p.alt}` : `Pokaż zdjęcie ${index + 1} z ${n}: ${p.alt}`}
                onClick={() => setActive(index)}>
                <Image src={`/galeria-retusz/${p.file}`} alt="" width={p.width} height={p.height} sizes="(max-width: 600px) 100px, 140px" loading="lazy" />
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={ui.dialog(active + 1, n)}
        onCancel={e => { e.preventDefault(); close(); }}
        onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={() => { touch.current = null; }}>
        {expanded && <>
          <button ref={closeButton} type="button" className="lb-btn lb-close" onClick={close} aria-label={ui.close}>×</button>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label={ui.prev}>‹</button>
          <figure>
            <Image key={current.file} src={`/galeria-retusz/${current.file}`} alt={current.alt} width={current.width} height={current.height} sizes="100vw" />
            <figcaption aria-live="polite">{active + 1} / {n} · {current.alt}</figcaption>
          </figure>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label={ui.next}>›</button>
        </>}
      </dialog>
    </div>
  );
}
