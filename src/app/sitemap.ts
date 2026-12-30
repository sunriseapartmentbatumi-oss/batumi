import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { routePath, type Route, type Locale } from "@/lib/i18n";

const routes: Route[] = ["home", "guide", "contact", "booking", "photos"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const url = (r: Route, l: Locale) => `${base}${routePath(r, l) === "/" ? "" : routePath(r, l)}`;
  return routes.flatMap((r) =>
    (["pl", "en", "ru"] as const).map((l) => ({
      url: url(r, l),
      alternates: { languages: { pl: url(r, "pl"), en: url(r, "en"), ru: url(r, "ru") } },
    })),
  );
}
