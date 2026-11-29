import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-jakarta" });

const isProd = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: "Prywatny apartament na 13. piętrze w Batumi – widok na Kaukaz, informacje i zapytanie o termin.",
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale} className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        {!isProd && <div className="banner">STAGING – wersja testowa</div>}
        <nav>
          <Link href="/">Strona główna</Link>
          <Link href="/#apartament">Apartament</Link>
          <Link href="/przewodnik">Przewodnik</Link>
          <Link href="/rezerwacja">Rezerwacja</Link>
        </nav>
        {children}
        <footer className="site-footer">
          <Link href="/zdjecia">Źródła i licencje zdjęć</Link>
        </footer>
      </body>
    </html>
  );
}
