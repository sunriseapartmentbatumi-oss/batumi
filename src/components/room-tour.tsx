"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { getGalleryPhotos, getRooms } from "@/lib/gallery";
import { roomPlanLabel } from "@/lib/gallery-extra";
import { getUi, type Locale } from "@/lib/i18n";

// Schemat poglądowy, bez skali; układ uproszczony [DO POTWIERDZENIA].
const plan: Record<string, { x: number; y: number; w: number; h: number }> = {
  przedpokoj: { x: 10, y: 10, w: 100, h: 60 },
  lazienka: { x: 120, y: 10, w: 70, h: 60 },
  dzienna: { x: 10, y: 80, w: 100, h: 70 },
  aneks: { x: 120, y: 80, w: 70, h: 70 },
  sypialnia: { x: 10, y: 160, w: 120, h: 60 },
  balkon: { x: 140, y: 160, w: 50, h: 60 },
};

export function RoomTour({ locale }: { locale: Locale }) {
  const rooms = getRooms(locale);
  const byFile = new Map(getGalleryPhotos(locale).map((p) => [p.file, p]));
  const ui = getUi(locale).tour;
  const instanceId = useId();
  const panelId = `${instanceId}-panel`;
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [idx, setIdx] = useState(0);
  const touchX = useRef<number | null>(null);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  const room = rooms.find((r) => r.id === roomId) ?? rooms[0];
  const photos = room.photos.map((f) => byFile.get(f)).filter((p) => p !== undefined);
  const n = photos.length;
  const photo = photos[Math.min(idx, Math.max(n - 1, 0))];

  const select = (id: string) => {
    setRoomId(id);
    setIdx(0);
  };
  const step = (d: number) => n > 0 && setIdx((i) => (i + d + n) % n);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = rooms[(i + d + rooms.length) % rooms.length];
    select(next.id);
    tabs.current[next.id]?.focus();
  };

  return (
    <div className="tour">
      <div className="tour-nav">
        <div role="tablist" aria-label={ui.rooms} className="tour-tabs">
          {rooms.map((r, i) => (
            <button
              key={r.id}
              ref={(el) => {
                tabs.current[r.id] = el;
              }}
              type="button"
              role="tab"
              id={`${instanceId}-tab-${r.id}`}
              aria-selected={r.id === room.id}
              aria-controls={panelId}
              tabIndex={r.id === room.id ? 0 : -1}
              className="tour-tab"
              onClick={() => select(r.id)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {r.name}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 200 230" className="tour-plan" role="group" aria-label={ui.planLabel}>
          {rooms.map((r) => {
            const p = plan[r.id];
            const active = r.id === room.id;
            const label = roomPlanLabel(locale, r.id, r.name);
            return (
              <g key={r.id} tabIndex={0} role="button" aria-label={ui.show(r.name)} aria-pressed={active} className={active ? "plan-room plan-active" : "plan-room"} onClick={() => select(r.id)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), select(r.id))}>
                <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="6" />
                <text x={p.x + p.w / 2} y={p.y + p.h / 2} textAnchor="middle" dominantBaseline="middle" textLength={label.length * 6 > p.w - 8 ? p.w - 8 : undefined} lengthAdjust="spacingAndGlyphs">{label}</text>
              </g>
            );
          })}
        </svg>
        <p className="tour-note">{ui.note}</p>
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={`${instanceId}-tab-${room.id}`} className="tour-panel" tabIndex={-1}>
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        {photo ? (
          <div
            className="tour-stage"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              else if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <Image key={photo.file} className="tour-img" src={`/galeria-logo/${photo.file}?v=20270102-50`} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 900px) 60vw, 100vw" />
            {n > 1 && (
              <>
                <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label={ui.prev}>‹</button>
                <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label={ui.next}>›</button>
                <p className="tour-count" aria-live="polite">{Math.min(idx, n - 1) + 1} / {n}</p>
              </>
            )}
          </div>
        ) : (
          <div className="placeholder" role="note">{ui.noPhotos}</div>
        )}
        {room.video && (
          <video className="tour-video" controls preload="none" playsInline src={`/galeria/${room.video}`} aria-label={ui.video(room.name)} />
        )}
        {room.panorama && (
          <iframe className="tour-pano" title={ui.pano(room.name)} src={room.panorama} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
        )}
      </div>
    </div>
  );
}
