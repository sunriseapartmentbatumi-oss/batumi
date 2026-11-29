import Link from "next/link";
import type { ReactNode } from "react";
import { getUi, routePath, type Locale } from "@/lib/i18n";
import { SiteNav } from "./site-nav";

const isProd = process.env.VERCEL_ENV === "production";

export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  const ui = getUi(locale);
  return (
    <body>
      {!isProd && <div className="banner">{ui.banner}</div>}
      <SiteNav locale={locale} />
      {children}
      <footer className="site-footer">
        <Link href={routePath("photos", locale)}>{ui.footer.credits}</Link>
      </footer>
    </body>
  );
}
