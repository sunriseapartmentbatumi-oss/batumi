import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { fontClass } from "@/components/fonts";
import { SiteChrome } from "@/components/site-chrome";
import { extraLocales, isExtraLocale, languageInfo } from "@/lib/languages";
import { siteConfig } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import "../globals.css";

export const dynamicParams = false;
export function generateStaticParams() { return extraLocales.map(lang => ({ lang })); }
export const metadata: Metadata = { metadataBase:new URL(siteUrl()),title:{default:siteConfig.name,template:`%s | ${siteConfig.name}`},robots:{index:false,follow:false} };
export default async function Layout({children,params}:{children:ReactNode;params:Promise<{lang:string}>}) {
  const {lang} = await params;
  if (!isExtraLocale(lang)) notFound();
  return <html lang={lang} dir={languageInfo[lang].dir} className={fontClass}><SiteChrome locale={lang}>{children}</SiteChrome></html>;
}
