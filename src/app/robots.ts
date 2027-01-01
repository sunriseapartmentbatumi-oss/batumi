import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Indeksowanie tylko na produkcji Vercel; staging/preview pozostaje noindex.
export default function robots(): MetadataRoute.Robots {
  const prod = process.env.VERCEL_ENV === "production";
  return prod ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl()}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
