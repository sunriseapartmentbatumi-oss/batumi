import Link from "next/link";
import type { ReactNode } from "react";
import { getUi, routePath, type Locale } from "@/lib/i18n";
import { isExtraLocale } from "@/lib/languages";
import { extraText } from "@/lib/extra-translations";
import { SiteNav } from "./site-nav";

const isProd = process.env.VERCEL_ENV === "production";

export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  const ui = getUi(locale);
  const hasVideo = /^https:\/\//.test(process.env.APARTMENT_TOUR_VIDEO_URL || "");
  return (
    <body>
      {!isProd && <div className="banner">{ui.banner}</div>}
      <SiteNav locale={locale} hasVideo={hasVideo} />
      {isExtraLocale(locale) && <p className="locale-notice" lang={locale}>{extraText(locale,"notice","")}</p>}
      {children}
      <footer className="site-footer">
        <div className="footer-links">
          <Link href={routePath("status", locale)}>{ui.booking.checkStatus}</Link>
          <Link href={routePath("contact", locale)}>{ui.nav.contact}</Link>
          <Link href={routePath("photos", locale)}>{ui.footer.credits}</Link>
        </div>
      </footer>
    </body>
  );
}
