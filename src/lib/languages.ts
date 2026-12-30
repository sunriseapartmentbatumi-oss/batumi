export const languageInfo = {
  pl: { name: "Polski", country: "PL", intl: "pl-PL", dir: "ltr" },
  en: { name: "English", country: "GB", intl: "en-GB", dir: "ltr" },
  ru: { name: "Русский", country: "RU", intl: "ru-RU", dir: "ltr" },
  uk: { name: "Українська", country: "UA", intl: "uk-UA", dir: "ltr" },
  ka: { name: "ქართული", country: "GE", intl: "ka-GE", dir: "ltr" },
  es: { name: "Español", country: "ES", intl: "es-ES", dir: "ltr" },
  tr: { name: "Türkçe", country: "TR", intl: "tr-TR", dir: "ltr" },
  ar: { name: "العربية", country: null, intl: "ar", dir: "rtl" },
  de: { name: "Deutsch", country: "DE", intl: "de-DE", dir: "ltr" },
  he: { name: "עברית", country: "IL", intl: "he-IL", dir: "rtl" },
} as const;
export type Locale = keyof typeof languageInfo;
export const locales = Object.keys(languageInfo) as Locale[];
export const extraLocales = ["uk", "ka", "es", "tr", "ar", "he", "de"] as const;
export type ExtraLocale = (typeof extraLocales)[number];
export type FullLocale = "pl" | "en" | "ru";
export const isExtraLocale = (v: unknown): v is ExtraLocale => typeof v === "string" && (extraLocales as readonly string[]).includes(v);
export const baseLocale = (locale: Locale): FullLocale => isExtraLocale(locale) ? "en" : locale;
export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && Object.hasOwn(languageInfo, v);
}
