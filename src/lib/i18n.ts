import type { Metadata } from "next";
import { content as contentPl } from "@/lib/site";
import { contentEn } from "@/lib/content-en";
import { uiEn, uiPl } from "@/lib/ui-strings";
import { ruleMessage } from "@/lib/booking/rules";
import { isIsoDate } from "@/lib/booking/availability";

// Wersje językowe: PL bez prefiksu (domyślna), EN pod /en. Wszystkie teksty: site.ts (PL), content-en.ts (EN), ui-strings.ts (UI obu języków).
export type Locale = "pl" | "en";
export const locales: readonly Locale[] = ["pl", "en"];

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type Content = Widen<typeof contentPl>;

export function getContent(locale: Locale): Content {
  return locale === "en" ? contentEn : contentPl;
}

export function getUi(locale: Locale) {
  return locale === "en" ? uiEn : uiPl;
}

export function isLocale(v: unknown): v is Locale {
  return v === "pl" || v === "en";
}

export type Route = "home" | "guide" | "contact" | "booking" | "status" | "photos";

const paths: Record<Route, Record<Locale, string>> = {
  home: { pl: "/", en: "/en" },
  guide: { pl: "/przewodnik", en: "/en/guide" },
  contact: { pl: "/kontakt", en: "/en/contact" },
  booking: { pl: "/rezerwacja", en: "/en/booking" },
  status: { pl: "/rezerwacja/status", en: "/en/booking/status" },
  photos: { pl: "/zdjecia", en: "/en/photos" },
};

export function routePath(route: Route, locale: Locale): string {
  return paths[route][locale];
}

export function sectionPath(id: string, locale: Locale): string {
  return `${locale === "en" ? "/en" : ""}/#${id}`.replace("/en/#", "/en#");
}

// Odpowiednik bieżącej ścieżki w drugim języku (dla przełącznika); nieznane ścieżki prowadzą na stronę główną.
export function switchPath(pathname: string, to: Locale): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  for (const route of Object.keys(paths) as Route[]) {
    for (const l of locales) if (paths[route][l] === clean) return paths[route][to];
  }
  return paths.home[to];
}

/** W drugim języku zachowaj sekcję i wybrane daty, ale nigdy dane kontaktowe. */
export function switchLocation(pathname: string, to: Locale, hash = "", query = ""): string {
  const target = switchPath(pathname, to);
  if (target === routePath("home", to) && /^#[a-z0-9-]+$/.test(hash)) return target + hash;
  if (target === routePath("booking", to)) {
    const params = new URLSearchParams(query);
    const start = params.get("check_in");
    const end = params.get("check_out");
    if (isIsoDate(start) && isIsoDate(end) && start < end) return target + "?" + new URLSearchParams({ check_in: start, check_out: end });
  }
  return target;
}

export function alternates(route: Route, locale: Locale): Metadata["alternates"] {
  return {
    canonical: paths[route][locale],
    languages: { pl: paths[route].pl, en: paths[route].en, "x-default": paths[route].pl },
  };
}

// Komunikaty zwracane przez akcje serwerowe są po polsku; wersja EN tłumaczy je słownikiem (brak wpisu = oryginał).
export function translateServerMessage(message: string | undefined, locale: Locale): string | undefined {
  if (!message || locale === "pl") return message;
  const exact = uiEn.serverMessages[message];
  if (exact) return exact;
  const stay = /^Minimalny pobyt: (.+)$/.exec(message);
  if (stay) return `Minimum stay: ${stay[1]}`;
  const min = /^Minimalny pobyt to (\d+) /.exec(message);
  if (min) return ruleMessage({ kind: "min_nights", minNights: Number(min[1]) }, "en");
  const season = /^Rezerwacje przyjmujemy w sezonie od (\d+)\.(\d+) do (\d+)\.(\d+)$/.exec(message);
  if (season) {
    const md = (d: string, m: string) => `${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    return ruleMessage({ kind: "season", start: md(season[1], season[2]), end: md(season[3], season[4]) }, "en");
  }
  return message;
}

export function localeFromForm(formData: FormData): Locale {
  return formData.get("locale") === "en" ? "en" : "pl";
}
