"use client";

import { useState } from "react";
import { getUi, type Locale } from "@/lib/i18n";
import { neighbourhoodMap } from "@/lib/site";
import { tileText } from "@/lib/home-tile-copy";

export function NeighbourhoodMap({ locale }: { locale: Locale }) {
  const ui = getUi(locale).neighbourhood;
  // Mapa widoczna domyślnie; gość nadal może ją wyłączyć.
  const [loaded, setLoaded] = useState(true);
  const [view, setView] = useState<"map" | "street">("map");
  const panorama = neighbourhoodMap.panoramaUrl;
  const noPanorama = view === "street" && !panorama;

  function openMap() {
    setLoaded(true);
    setView("map");
  }

  return (
    <div className="neighbourhood-map">
      <div className="neighbourhood-map-bar">
        <div>
          <span className="neighbourhood-map-label">{ui.addressLabel}</span>
          <strong>{neighbourhoodMap.hotel}</strong>
          <span>{neighbourhoodMap.address}, {tileText(locale, "country")}</span>
          <a className="neighbourhood-external" href={`${neighbourhoodMap.externalUrl}&hl=${locale}`} target="_blank" rel="noreferrer">{ui.openMaps} ↗</a>
        </div>
        {loaded && panorama && (
          <div className="neighbourhood-map-actions" role="group" aria-label={ui.mapTitle}>
            <button type="button" aria-pressed={view === "map"} onClick={openMap}>{ui.map}</button>
            <button type="button" aria-pressed={view === "street"} onClick={() => setView("street")}>{ui.street}</button>
          </div>
        )}
      </div>
      <div className="neighbourhood-map-stage">
        {!loaded ? (
          <div className="neighbourhood-map-message">
            <h3>{ui.mapTitle}</h3>
            <p>{ui.privacy} <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">{ui.privacyLink}</a></p>
            <button type="button" className="neighbourhood-primary" onClick={openMap}>{ui.load}</button>
          </div>
        ) : noPanorama ? (
          <div className="neighbourhood-map-message">
            <h3>{ui.unavailableTitle}</h3>
            <p>{ui.unavailable}</p>
            <button type="button" className="neighbourhood-primary" onClick={openMap}>{ui.back}</button>
          </div>
        ) : (
          <>
            <iframe
              key={view}
              title={view === "street" ? ui.streetTitle : ui.mapTitle}
              src={view === "street" && panorama ? panorama : neighbourhoodMap.placeUrl.replaceAll("!1spl!2spl", `!1s${locale}!2s${locale}`)}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            {view === "map" && panorama && (
              <button type="button" className="neighbourhood-street-overlay" onClick={() => setView("street")}>{ui.street}</button>
            )}
          </>
        )}
      </div>
      {loaded && (
        <div className="neighbourhood-map-foot">
          <div className="neighbourhood-map-notes">
            <p>{panorama ? ui.mapHint : ui.mapHintUnavailable}</p>
            <p>{ui.privacy} <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">{ui.privacyLink}</a></p>
          </div>
          <button type="button" onClick={() => { setLoaded(false); setView("map"); }}>{ui.close}</button>
        </div>
      )}
    </div>
  );
}
