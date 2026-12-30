import type { Metadata } from "next";
import { apartmentArea, siteConfig, content as contentPl } from "@/lib/site";
import { contentRu } from "@/lib/content-ru";
import { uiRu } from "@/lib/ui-ru";
import { contentEn } from "@/lib/content-en";
import { uiEn, uiPl } from "@/lib/ui-strings";
import { ruleMessage } from "@/lib/booking/rules";
import { isIsoDate } from "@/lib/booking/availability";

import { languageInfo, isExtraLocale, isLocale, locales, type Locale, type FullLocale } from "@/lib/languages";
import { extraText, type ExtraText } from "@/lib/extra-translations";
export { isLocale, locales, type Locale };

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type Content = Widen<typeof contentPl>;

export function getContent(locale: Locale): Content {
  if (!isExtraLocale(locale)) return locale === "ru" ? contentRu : locale === "en" ? contentEn : contentPl;
  const c: Content = contentEn;
  const x = (k: ExtraText, f: string) => extraText(locale, k, f);
  return { ...c, hero: { ...c.hero, title: x("hero", c.hero.title), text:x("heroText",c.hero.text),text2:x("heroText2",c.hero.text2),cta: x("ask", c.hero.cta), facts:[
      {label:x("size","Area"),value:`${x("approx","Approx.")} ${apartmentArea.interiorM2} m² + ${x("balcony","balcony")} ${apartmentArea.balconyM2} m²`},
      {label:x("floor","Floor"),value:"13"},
      {label:x("guests","Guests"),value:`3 ${x("adults","Adults")} / 2 + 2 ${x("children","Children")}`},
      {label:x("view","View"),value:x("caucasus","Caucasus")}
    ] },
    space: {...c.space, title:x("space",c.space.title)}, equipment:{...c.equipment,title:x("equipment",c.equipment.title)},
    included:{...c.included,title:x("included",c.included.title)},
    guestBenefits:{...c.guestBenefits,title:x("benefits",c.guestBenefits.title),items:c.guestBenefits.items.map((item,i)=>({...item,title:x((["sababa","driver","help"] as const)[i],item.title)}))},
    faq:{...c.faq,title:x("faq",c.faq.title)}, rules:{...c.rules,title:x("rules",c.rules.title)},
    directions:{...c.directions,title:x("directions",c.directions.title)}, area:{...c.area,title:x("area",c.area.title)},
    guide:{...c.guide,title:x("guide",c.guide.title)}, tour:{...c.tour,title:x("walkthrough",c.tour.title)},
    gallery:{...c.gallery,title:x("gallery",c.gallery.title)}, cta:{...c.cta,title:x("ask",c.cta.title),text:x("confirmation",c.cta.text)}
  };
}

export function getUi(locale: Locale) {
  if (!isExtraLocale(locale)) return locale === "ru" ? uiRu : locale === "en" ? uiEn : uiPl;
  const x = (k: ExtraText, f: string) => extraText(locale, k, f);
  const u = uiEn;
  return { ...u, htmlLang:locale, intlLocale:languageInfo[locale].intl, banner:"STAGING – "+x("test",u.banner),
    nav:{...u.nav,home:x("home",u.nav.home),apartment:x("apartment",u.nav.apartment),guide:x("guide",u.nav.guide),now:x("now",u.nav.now),tour:x("walkthrough",u.nav.tour),video:x("video",u.nav.video),calendar:x("calendar",u.nav.calendar),directions:x("directions",u.nav.directions),gallery:x("gallery",u.nav.gallery),rules:x("rules",u.nav.rules),area:x("area",u.nav.area),insurance:x("insurance",u.nav.insurance),contact:x("contact",u.nav.contact),cta:x("ask",u.nav.cta),aria:x("menu",u.nav.aria),open:x("open",u.nav.open),close:x("close",u.nav.close)},
    home:{...u.home,apartment:x("apartment",u.home.apartment),tour:x("walkthrough",u.home.tour),seeGuide:x("guideLink",u.home.seeGuide),insuranceNotice:x("insuranceNotice",u.home.insuranceNotice)},
    footer:{credits:x("credits",u.footer.credits)},
    meta:{...u.meta,siteDescription:x("siteDescription",u.meta.siteDescription),guideDescription:x("siteDescription",u.meta.guideDescription),contactDescription:x("siteDescription",u.meta.contactDescription),bookingDescription:x("siteDescription",u.meta.bookingDescription),photosDescription:x("siteDescription",u.meta.photosDescription),guideTitle:x("guide",u.meta.guideTitle),contactTitle:x("contact",u.meta.contactTitle),bookingTitle:x("booking",u.meta.bookingTitle),statusTitle:x("status",u.meta.statusTitle),photosTitle:x("credits",u.meta.photosTitle)},
    booking:{...u.booking,title:x("booking",u.booking.title),availabilityUnavailable:x("noAvailability",u.booking.availabilityUnavailable),seasonNotConfigured:x("season",u.booking.seasonNotConfigured),notConfirmed:x("confirmation",u.booking.notConfirmed),checkStatus:x("checkStatus",u.booking.checkStatus),backHome:x("back",u.booking.backHome)},
    contact:{...u.contact,title:x("contact",u.contact.title)}, photos:{...u.photos,title:x("credits",u.photos.title)},
    form:{...u.form,checkStatus:x("checkStatus",u.form.checkStatus),statusPending:x("pending",u.form.statusPending),checkIn:x("arrival",u.form.checkIn),checkOut:x("departure",u.form.checkOut),adultsLabel:x("adults",u.form.adultsLabel),childrenLabel:x("children",u.form.childrenLabel),firstName:x("name",u.form.firstName),lastName:x("surname",u.form.lastName),email:x("email",u.form.email),phone:x("phone",u.form.phone),message:x("message",u.form.message),termsPre:x("accept",u.form.termsPre),termsLink:x("terms",u.form.termsLink),privacyPre:x("read",u.form.privacyPre),privacyLink:x("privacy",u.form.privacyLink),legalClose:x("close",u.form.legalClose),submit:x("send",u.form.submit),sending:x("sending",u.form.sending),datesTitle:x("dates",u.form.datesTitle),guestsTitle:x("guests",u.form.guestsTitle),contactTitle:x("details",u.form.contactTitle),calPrev:x("previous",u.form.calPrev),calNext:x("next",u.form.calNext),calHint:x("select",u.form.calHint),calClear:x("clear",u.form.calClear),legendFree:x("free",u.form.legendFree),legendTaken:x("taken",u.form.legendTaken),legendSelected:x("selected",u.form.legendSelected)},
    statusPage:{...u.statusPage,title:x("status",u.statusPage.title),back:x("booking",u.statusPage.back)},
    statusForm:{...u.statusForm,email:x("email",u.statusForm.email),submit:x("checkStatus",u.statusForm.submit),checking:x("loading",u.statusForm.checking)},
    statusLabels:{pending_payment:x("pending",u.statusLabels.pending_payment),confirmed:x("confirmed",u.statusLabels.confirmed),cancelled:x("cancelled",u.statusLabels.cancelled),expired:x("expired",u.statusLabels.expired),completed:x("completed",u.statusLabels.completed)}
  };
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
  const images = [{ url: "/og-default.png", width: 1200, height: 630, alt: siteConfig.name }];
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
  if (stay) return locale === "ru" ? `Минимальный срок: ${stay[1]}` : `Minimum stay: ${stay[1]}`;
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
