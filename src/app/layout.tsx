import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { SiteNav } from "./site-nav";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-body-src" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-head-src" });

const isProd = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: "Prywatny apartament na 13. piętrze w Batumi – widok na Kaukaz, informacje i zapytanie o termin.",
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale} className={`${dmSans.variable} ${fraunces.variable}`}>
      <body>
        {!isProd && <div className="banner">STAGING – wersja testowa</div>}
        <SiteNav />
        {children}
        <footer className="site-footer">
          <Link href="/zdjecia">Źródła i licencje zdjęć</Link>
        </footer>
      </body>
    </html>
  );
}
