import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { routePath, type Route } from "@/lib/i18n";

const routes: Route[] = ["home", "guide", "contact", "booking"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const url = (r: Route, l: "pl" | "en") => `${base}${routePath(r, l) === "/" ? "" : routePath(r, l)}`;
  return routes.flatMap((r) =>
    (["pl", "en"] as const).map((l) => ({
      url: url(r, l),
      alternates: { languages: { pl: url(r, "pl"), en: url(r, "en") } },
    })),
  );
}
