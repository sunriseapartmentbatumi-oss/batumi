export const PRODUCTION_URL = "https://sunriseapartmentbatumi.pl";

// Staging i dev korzystają z NEXT_PUBLIC_APP_URL; produkcja bez tej zmiennej dostaje domenę docelową (nigdy *.vercel.app).
export function siteUrl(env: Record<string, string | undefined> = process.env): string {
  const explicit = env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;
  return env.VERCEL_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
}
