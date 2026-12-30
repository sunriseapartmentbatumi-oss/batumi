import type { Metadata } from "next";
import { headers } from "next/headers";
import { NotFoundView } from "@/components/not-found-view";
import { isExtraLocale } from "@/lib/languages";

export const metadata: Metadata = { title: "404", robots: { index: false, follow: false } };

// Segment [lang] nie przekazuje parametru do not-found; język bierzemy z nagłówka ustawianego przez middleware.
export default async function NotFound() {
  const lang = (await headers()).get("x-locale");
  return <NotFoundView locale={isExtraLocale(lang) ? lang : "pl"} />;
}
