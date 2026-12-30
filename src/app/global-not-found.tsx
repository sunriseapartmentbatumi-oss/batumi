import type { Metadata } from "next";
import { headers } from "next/headers";
import { fontClass } from "@/components/fonts";
import { NotFoundView } from "@/components/not-found-view";
import { SiteChrome } from "@/components/site-chrome";
import { isLocale, languageInfo, type Locale } from "@/lib/languages";
import "./globals.css";

export const metadata: Metadata = { title: "404", robots: { index: false, follow: false } };

// Nieistniejący adres nie trafia do żadnej grupy layoutów, więc język wykrywamy z nagłówka x-locale (middleware).
export default async function GlobalNotFound() {
  // Przy twardym 404 z routingu (dynamicParams=false) nagłówki mogą być niedostępne.
  const raw = await headers().then(h => h.get("x-locale")).catch(() => null);
  const locale: Locale = isLocale(raw) ? raw : "pl";
  return (
    <html lang={locale} dir={languageInfo[locale].dir} className={fontClass}>
      <SiteChrome locale={locale}>
        <NotFoundView locale={locale} />
      </SiteChrome>
    </html>
  );
}
