"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getGalleryPhotos } from "@/lib/gallery";
import { getUi, type Locale } from "@/lib/i18n";

export function Gallery({ locale }: { locale: Locale }) {
  const photos = getGalleryPhotos(locale);
  const ui = getUi(locale).gallery;
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const n = photos.length;

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, go]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.file}>
            <button
              type="button"
              className="gallery-item"
              aria-label={ui.zoom(i + 1, n, p.alt)}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
            >
              <Image src={`/galeria-retusz/${p.file}`} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 760px) 33vw, 50vw" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {current && open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={ui.dialog(open + 1, n)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <button type="button" className="lb-btn lb-close" onClick={close} aria-label={ui.close} autoFocus>×</button>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label={ui.prev}>‹</button>
          <figure>
            <Image src={`/galeria-retusz/${current.file}`} alt={current.alt} width={current.width} height={current.height} sizes="100vw" priority />
            <figcaption>{open + 1} / {n}</figcaption>
          </figure>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label={ui.next}>›</button>
        </div>
      )}
    </>
  );
}
