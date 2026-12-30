"use client";
import Link from "next/link";
import { routePath, type Locale } from "@/lib/i18n";
import { notFoundText } from "@/lib/not-found-text";

export function ErrorView({ locale, reset }: { locale: Locale; reset: () => void }) {
  const t = notFoundText[locale];
  return (
    <main className="page not-found" role="alert">
      <h1>{t.errorTitle}</h1>
      <p>{t.errorNote}</p>
      <p className="not-found-actions">
        <button type="button" className="btn btn-submit" onClick={reset}>{t.retry}</button>
        <Link className="btn" href={routePath("home", locale)}>{t.home}</Link>
      </p>
    </main>
  );
}
