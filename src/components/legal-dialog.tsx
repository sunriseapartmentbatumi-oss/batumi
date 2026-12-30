"use client";
import { languageInfo, type Locale } from "@/lib/languages";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LEGAL, type LegalKind } from "@/content/legal";

// Dialog jest renderowany w <body> (portal), by nie leżał w <label> zgody i nie przełączał checkboxa.
// Natywny <dialog> + showModal(): focus trap, Esc i zwrot fokusu zapewnia przeglądarka; formularz pozostaje na stronie.
export function LegalDialog({ kind, locale, label, closeLabel }: { kind: LegalKind; locale: Locale; label: string; closeLabel: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const doc = LEGAL[locale][kind];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <>
      <button type="button" className="link-btn" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>{label}</button>
      {mounted && createPortal(
      <dialog
        ref={ref}
        className="legal-dialog"
        lang={locale} dir={languageInfo[locale].dir}
        aria-labelledby={titleId}
        onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      >
        <div className="legal-head">
          <h2 id={titleId}>{doc.title}</h2>
          <button type="button" className="legal-close" onClick={() => ref.current?.close()}>{closeLabel}</button>
        </div>
        <div className="legal-body" lang={locale} dir={languageInfo[locale].dir} tabIndex={0}>
          {doc.draftBanner && <p className="legal-draft"><strong>{doc.draftBanner}</strong></p>}
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h3>{s.heading}</h3>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
        </div>
      </dialog>,
      document.body)}
    </>
  );
}
