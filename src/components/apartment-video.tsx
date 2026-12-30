import type { Locale } from "@/lib/i18n";
import { tileText } from "@/lib/home-tile-copy";
export function ApartmentVideo({ locale }: { locale: Locale }) {
  const src = process.env.APARTMENT_TOUR_VIDEO_URL;
  if (!src || !/^https:\/\//.test(src)) return null;
  return <section id="film" className="band" aria-labelledby="film-h">
    <div className="wrap">
      <h2 id="film-h">{tileText(locale, "videoTitle")}</h2>
      <p>{tileText(locale, "videoDescription")}</p>
      <video controls playsInline preload="none" style={{width:"100%",maxHeight:"75vh"}} aria-label={tileText(locale, "videoLabel")}>
        <source src={src} type="video/mp4" />
        <p><a href={src}>{tileText(locale, "openVideo")}</a></p>
      </video>
      <p><a href={src} target="_blank" rel="noopener noreferrer">{tileText(locale, "separateVideo")}</a></p>
    </div>
  </section>;
}
