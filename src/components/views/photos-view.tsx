import { getHeroPhotos } from "@/lib/gallery";
import { getUi, type Locale } from "@/lib/i18n";

export function PhotosView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).photos;
  return (
    <main className="band">
      <div className="wrap">
        <h1>{ui.title}</h1>
        <p>{ui.intro}</p>
        <ul className="credits">
          {getHeroPhotos(locale).map((p) => (
            <li key={p.file}>
              {p.alt}. {ui.author}: {p.author}. <a href={p.source} target="_blank" rel="noopener noreferrer">{ui.fileLink}</a>.{" "}
              {ui.license}: <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>.
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
