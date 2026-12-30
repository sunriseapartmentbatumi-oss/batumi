import type { Locale } from "@/lib/i18n";

const scenes = [
  ["01-wyspa", "Artystyczna wizja przyszłości Batumi: wyspa i marina", "Artistic vision of future Batumi: island and marina"],
  ["02-starowka", "Ilustracja inspirowana starówką Batumi", "Illustration inspired by Old Batumi"],
  ["03-noc", "Artystyczna wizja nocnego Batumi ze smugami świateł", "Artistic vision of Batumi at night with light trails"],
  ["04-i-love-batumi", "Ilustracja AI napisu „I ❤️ BATUMI” wśród palm o zachodzie słońca", "AI illustration of the “I ❤️ BATUMI” sign among palms at sunset", "04-i-love-batumi-mobile"],
  ["05-kuchnia", "Ilustracja kuchni adżarskiej: chaczapuri i chinkali", "Illustration of Adjarian cuisine: khachapuri and khinkali"],
  ["06-panorama", "Artystyczna panorama wybrzeża inspirowana Batumi", "Artistic coastal panorama inspired by Batumi"],
] as const;

export function getHeroArt(locale: Locale) {
  const ru = ["Художественное видение будущего Батуми: остров и марина", "Иллюстрация Старого Батуми", "Художественное видение ночного Батуми", "Иллюстрация ИИ: надпись I ❤️ BATUMI среди пальм на закате", "Иллюстрация аджарской кухни: хачапури и хинкали", "Художественная панорама побережья Батуми"];
  return scenes.map(([file, pl, en, portrait], index) => ({
    file: `${file}.webp`,
    width: 1672,
    height: 941,
    alt: locale === "ru" ? ru[index] : locale !== "pl" ? en : pl,
    portrait: portrait && `${portrait}.webp`,
  }));
}
