import { siteUrl } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { routePath, type Route, type Locale } from "@/lib/i18n";
import { galleryPhotos } from "@/lib/gallery";
import { brandedIllustrations, illustrationUrl } from "@/lib/branded-media";

const routes: Route[] = ["home", "guide", "contact", "booking", "photos"];
const homeImages = [
  ...galleryPhotos.map(p => `/galeria-logo/${p.file}`),
  "/apartment-logo/przestrzen.webp", "/apartment-logo/wyposazenie.webp",
  ...brandedIllustrations.filter(p => p !== "og-default.png").map(illustrationUrl),
];
const guideImages = brandedIllustrations.filter(p => p.startsWith("attractions/") || p === "batumi-ai/03-noc.webp").map(illustrationUrl);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const url = (r: Route, l: Locale) => `${base}${routePath(r, l) === "/" ? "" : routePath(r, l)}`;
  return routes.flatMap((r) =>
    (["pl", "en", "ru"] as const).map((l) => ({
      url: url(r, l),
      alternates: { languages: { pl: url(r, "pl"), en: url(r, "en"), ru: url(r, "ru") } },
      ...(r === "home" ? { images: homeImages.map(p => `${base}${p}`) } : r === "guide" ? { images: guideImages.map(p => `${base}${p}`) } : {}),
    })),
  );
}
