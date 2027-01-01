import type { Metadata } from "next";
import { siteConfig, content as contentPl } from "@/lib/site";
import { contentRu } from "@/lib/content-ru";
import { uiRu } from "@/lib/ui-ru";
import { contentEn } from "@/lib/content-en";
import { uiEn, uiPl } from "@/lib/ui-strings";
import { getExtraContent } from "@/lib/content-extra";
import { getExtraUi } from "@/lib/ui-extra";
import { bookingValidationMessages, extraBookingServerMessages } from "@/lib/booking/server-messages-extra";
import { ruleMessage } from "@/lib/booking/rules";
import { isIsoDate } from "@/lib/booking/availability";

import { isExtraLocale, isLocale, locales, type Locale, type FullLocale } from "@/lib/languages";
export { isLocale, locales, type Locale };

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type Content = Widen<typeof contentPl>;

// Każda wersja językowa ma własną kompletną treść; bez domyślnego EN w kaflach.
export function getContent(locale: Locale): Content {
  if (isExtraLocale(locale)) return getExtraContent(locale);
  return locale === "ru" ? contentRu : locale === "en" ? contentEn : contentPl;
}

export function getUi(locale: Locale): typeof uiPl {
  if (isExtraLocale(locale)) {
    const ui = getExtraUi(locale);
    return { ...ui, serverMessages: { ...ui.serverMessages, ...extraBookingServerMessages[locale] } };
  }
  if (locale === "pl") return uiPl;
  const ui = locale === "ru" ? uiRu : uiEn;
  return { ...ui, serverMessages: { ...ui.serverMessages, ...bookingValidationMessages[locale] } };
}

export type Route = "home" | "guide" | "contact" | "booking" | "status" | "photos";

const paths: Record<Route, Record<FullLocale, string>> = {
  home: { pl: "/", en: "/en", ru: "/ru" },
  guide: { pl: "/przewodnik", en: "/en/guide", ru: "/ru/guide" },
  contact: { pl: "/kontakt", en: "/en/contact", ru: "/ru/contact" },
  booking: { pl: "/rezerwacja", en: "/en/booking", ru: "/ru/booking" },
  status: { pl: "/rezerwacja/status", en: "/en/booking/status", ru: "/ru/booking/status" },
  photos: { pl: "/zdjecia", en: "/en/photos", ru: "/ru/photos" },
};

export function routePath(route: Route, locale: Locale): string {
  return isExtraLocale(locale) ? "/"+locale+paths[route].en.slice(3) : paths[route][locale];
}

export function sectionPath(id: string, locale: Locale): string {
  return `${routePath("home", locale)}#${id}`;
}

// Odpowiednik bieżącej ścieżki w drugim języku (dla przełącznika); nieznane ścieżki prowadzą na stronę główną.
export function switchPath(pathname: string, to: Locale): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  for (const route of Object.keys(paths) as Route[]) {
    for (const l of locales) if (routePath(route,l) === clean) return routePath(route,to);
  }
  return routePath("home",to);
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

export function pageMetadata(route: Route, locale: FullLocale, title: string | undefined, description: string): Metadata {
  const url = routePath(route, locale);
  const shownTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const images = [{ url: "/sunrise-media/og-default.png?v=20270102-50", width: 1200, height: 630, alt: siteConfig.name }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: alternates(route, locale),
    openGraph: { type: "website", siteName: siteConfig.name, locale: getUi(locale).intlLocale.replace("-", "_"), title: shownTitle, description, url, images },
    twitter: { card: "summary_large_image", title: shownTitle, description, images: images.map((i) => i.url) },
  };
}

export function alternates(route: Route, locale: Locale): Metadata["alternates"] {
  return {
    canonical: routePath(route,locale),
    languages: { pl: paths[route].pl, en: paths[route].en, ru: paths[route].ru, "x-default": paths[route].pl },
  };
}

// Komunikaty zwracane przez akcje serwerowe są po polsku; EN i RU tłumaczą je słownikiem.
export function translateServerMessage(message: string | undefined, locale: Locale): string | undefined {
  if (!message || locale === "pl") return message;
  const exact = getUi(locale).serverMessages[message];
  if (exact) return exact;
  const stay = /^Minimalny pobyt: (.+)$/.exec(message);
  if (stay) {
    const lead: Record<Locale, string> = { pl: "Minimalny pobyt", en: "Minimum stay", ru: "Минимальный срок", uk: "Мінімальний термін", ka: "მინიმალური ხანგრძლივობა", es: "Estancia mínima", tr: "Asgari konaklama", ar: "الحد الأدنى للإقامة", de: "Mindestaufenthalt", he: "שהייה מינימלית", fr: "Séjour minimum", ja: "最低宿泊日数", zh: "最短住宿", nb: "Minste opphold" };
    const count = /^([0-9]+)\s*(?:noc|noce|nocy)$/.exec(stay[1]);
    if (count) return ruleMessage({kind:"min_nights",minNights:Number(count[1])}, locale);
    return `${lead[locale]}: ${stay[1]}`;
  }
  const min = /^Minimalny pobyt to (\d+) /.exec(message);
  if (min) return ruleMessage({ kind: "min_nights", minNights: Number(min[1]) }, locale);
  const season = /^Rezerwacje przyjmujemy w sezonie od (\d+)\.(\d+) do (\d+)\.(\d+)$/.exec(message);
  if (season) {
    const md = (d: string, m: string) => `${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    return ruleMessage({ kind: "season", start: md(season[1], season[2]), end: md(season[3], season[4]) }, locale);
  }
  return message;
}

export function localeFromForm(formData: FormData): Locale {
  const locale = formData.get("locale");
  return isLocale(locale) ? locale : "pl";
}
