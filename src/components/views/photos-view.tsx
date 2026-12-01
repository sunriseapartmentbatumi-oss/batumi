import { getHeroPhotos } from "@/lib/gallery";
import { getUi, type Locale } from "@/lib/i18n";

export function PhotosView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).photos;
  return (
    <main className="band">
      <div className="wrap">
        <h1>{ui.title}</h1>
        <p>{locale === "en" ? "The six hero images are AI illustrations inspired by Batumi, not documentary photographs. The island and city scenes are artistic interpretations. The hotel entrance illustration uses an official Wyndham photograph as a reference; AI processing does not remove rights in that source. Apartment gallery uses AI-retouched versions of the owner’s photographs; fine details may differ from the originals. Optional music is an original procedural ambient composition, generated in your browser only when enabled." : "Sześć obrazów w nagłówku to ilustracje AI inspirowane Batumi, nie fotografie dokumentalne. Wyspa i sceny miasta są artystycznymi interpretacjami. Ilustracja wejścia hotelu wykorzystuje jako referencję oficjalne zdjęcie Wyndham; opracowanie AI nie usuwa praw do źródła. Galeria apartamentu używa wersji zdjęć właściciela z retuszem AI; drobne detale mogą odbiegać od oryginałów. Opcjonalna muzyka to autorska kompozycja ambientowa, tworzona w przeglądarce wyłącznie po włączeniu."}</p>
        <p><a href="https://www.wyndhamhotels.com/en-uk/laquinta/batumi-georgia/la-quinta-batumi/overview">La Quinta by Wyndham — źródło referencji hotelu</a></p>
        <h2>{locale === "en" ? "Previously used illustrative photographs" : "Wcześniej używane zdjęcia ilustracyjne"}</h2>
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
