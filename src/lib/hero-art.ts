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

// Playback is independent of locale and pointer/focus position.
export function heroIsPaused(manual: boolean | null, reducedMotion: boolean): boolean {
  return manual ?? reducedMotion;
}

export function nextHeroIndex(index: number, step: number, count: number): number {
  return ((index + step) % count + count) % count;
}

type HeroControls = { role: string; label: string; prev: string; next: string; pause: string; play: string; slide: string };
export const heroControls: Record<Locale, HeroControls> = {
  pl: { role: "karuzela", label: "Ilustracje Batumi", prev: "Poprzedni slajd", next: "Następny slajd", pause: "Zatrzymaj slajdy", play: "Wznów slajdy", slide: "Slajd" },
  en: { role: "carousel", label: "Batumi illustrations", prev: "Previous slide", next: "Next slide", pause: "Pause slides", play: "Play slides", slide: "Slide" },
  ru: { role: "карусель", label: "Иллюстрации Батуми", prev: "Предыдущий слайд", next: "Следующий слайд", pause: "Приостановить слайды", play: "Возобновить слайды", slide: "Слайд" },
  uk: { role: "карусель", label: "Ілюстрації Батумі", prev: "Попередній слайд", next: "Наступний слайд", pause: "Призупинити показ", play: "Відновити показ", slide: "Слайд" },
  ka: { role: "კარუსელი", label: "ბათუმის ილუსტრაციები", prev: "წინა სლაიდი", next: "შემდეგი სლაიდი", pause: "სლაიდების შეჩერება", play: "სლაიდების გაგრძელება", slide: "სლაიდი" },
  es: { role: "carrusel", label: "Ilustraciones de Batumi", prev: "Diapositiva anterior", next: "Diapositiva siguiente", pause: "Pausar imágenes", play: "Reanudar imágenes", slide: "Diapositiva" },
  tr: { role: "karusel", label: "Batum görselleri", prev: "Önceki slayt", next: "Sonraki slayt", pause: "Slaytları duraklat", play: "Slaytları sürdür", slide: "Slayt" },
  ar: { role: "عرض شرائح", label: "رسوم باتومي", prev: "الشريحة السابقة", next: "الشريحة التالية", pause: "إيقاف العرض مؤقتًا", play: "استئناف العرض", slide: "الشريحة" },
  he: { role: "קרוסלה", label: "איורים של בטומי", prev: "השקופית הקודמת", next: "השקופית הבאה", pause: "השהיית המצגת", play: "המשך המצגת", slide: "שקופית" },
  de: { role: "Karussell", label: "Illustrationen von Batumi", prev: "Vorheriges Bild", next: "Nächstes Bild", pause: "Bilder anhalten", play: "Bilder fortsetzen", slide: "Bild" },
};
