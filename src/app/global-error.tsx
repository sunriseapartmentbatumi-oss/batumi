"use client";
import { usePathname } from "next/navigation";
import { fontClass } from "@/components/fonts";
import { ErrorView } from "@/components/error-view";
import { isLocale, languageInfo, type Locale } from "@/lib/languages";
import "./globals.css";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  const first = usePathname()?.split("/")[1];
  const locale: Locale = isLocale(first) ? first : "pl";
  return (
    <html lang={locale} dir={languageInfo[locale].dir} className={fontClass}>
      <body>
        <ErrorView locale={locale} reset={reset} />
      </body>
    </html>
  );
}
