import type { Metadata } from "next";
import { heroPhotos } from "@/lib/gallery";

export const metadata: Metadata = { title: "Źródła i licencje zdjęć" };

export default function PhotoCreditsPage() {
  return (
    <main className="band">
      <div className="wrap">
        <h1>Źródła i licencje zdjęć</h1>
        <p>
          Zdjęcia w nagłówku strony głównej są ilustracyjne (przedstawiają Batumi, nie apartament) i pochodzą z Wikimedia Commons.
          Zostały przeskalowane i skonwertowane do formatu WebP; poza tym nie zmieniano ich treści. Zdjęcia apartamentu w galerii są własnością właściciela.
        </p>
        <ul className="credits">
          {heroPhotos.map((p) => (
            <li key={p.file}>
              {p.alt}. Autor: {p.author}. <a href={p.source} target="_blank" rel="noopener noreferrer">Strona pliku</a>.{" "}
              Licencja: <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a>.
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
