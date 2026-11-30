import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontClass } from "@/components/fonts";
import { SiteChrome } from "@/components/site-chrome";
import { getUi } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import "../globals.css";

const isProd = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: getUi("en").meta.siteDescription,
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayoutEn({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClass}>
      <SiteChrome locale="en">{children}</SiteChrome>
    </html>
  );
}
