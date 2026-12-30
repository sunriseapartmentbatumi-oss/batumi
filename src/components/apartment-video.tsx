import type { Locale } from "@/lib/i18n";
export function ApartmentVideo({ locale }: { locale: Locale }) {
  const src = process.env.APARTMENT_TOUR_VIDEO_URL;
  if (!src || !/^https:\/\//.test(src)) return null;
  const en = (locale !== "pl" && locale !== "ru");
  return <section id="film" className="band" aria-labelledby="film-h">
    <div className="wrap">
      <h2 id="film-h">{locale === "ru" ? "Видео апартамента" : en ? "Apartment video" : "Film z apartamentu"}</h2>
      <p>{locale === "ru" ? "Посмотрите апартамент и вид с балкона." : en ? "See the apartment and the view from the balcony." : "Obejrzyj apartament oraz widok z balkonu."}</p>
      <video controls playsInline preload="none" style={{width:"100%",maxHeight:"75vh"}} aria-label={locale === "ru" ? "Видео апартамента и балкона" : en ? "Apartment and balcony video" : "Film: apartament i widok z balkonu"}>
        <source src={src} type="video/mp4" />
        <p><a href={src}>{locale === "ru" ? "Открыть видео" : en ? "Open the video" : "Otwórz film"}</a></p>
      </video>
      <p><a href={src} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Открыть видео отдельно" : en ? "Open video separately" : "Otwórz film osobno"}</a></p>
    </div>
  </section>;
}
