"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
export function ApartmentTour3D({ locale }: { locale: Locale }) {
  const [started, setStarted] = useState(false);
  const en = locale === "en";
  return <div>
    <p>{en ? "An approximate 3D model, not a photographic scan. Dimensions, furnishings and scenery are simplified. Construction work is ongoing nearby." : "Poglądowy model 3D, nie skan fotograficzny. Wymiary, wyposażenie i krajobraz są uproszczone. W otoczeniu trwają prace budowlane."}</p>
    {started ? <>
      <iframe src="/spacer-3d/apartament.html" title={en ? "Apartment 3D walkthrough (Polish controls)" : "Spacer 3D po apartamencie"} style={{width:"100%",height:"720px",border:0}} sandbox="allow-scripts" referrerPolicy="no-referrer" />
      <button type="button" className="btn" onClick={() => setStarted(false)}>{en ? "Close 3D model" : "Zamknij model 3D"}</button>
    </> : <button type="button" className="btn" onClick={() => setStarted(true)}>{en ? "Start approximate 3D walkthrough" : "Uruchom poglądowy spacer 3D"}</button>}
    <p>{en ? "The model uses WebGL and loads the 3D engine from jsDelivr after you start it. Use the on-screen controls or WASD and drag to look around. The standard apartment description remains available above." : "Model wymaga WebGL. Po uruchomieniu pobiera silnik 3D z jsDelivr. Poruszaj się przyciskami lub WASD, przeciągaj widok, aby się rozglądać. Zwykły opis apartamentu jest dostępny powyżej."}</p>
  </div>;
}
