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
  const alternatives: Record<Exclude<Locale, "pl" | "en">, readonly string[]> = {
    ru: ["Художественное видение будущего Батуми: остров и марина","Иллюстрация Старого Батуми","Художественное видение ночного Батуми со световыми полосами","Иллюстрация ИИ: надпись I ❤️ BATUMI среди пальм на закате","Иллюстрация аджарской кухни: хачапури и хинкали","Художественная панорама побережья Батуми"],
    uk: ["Художнє бачення майбутнього Батумі: острів і марина","Ілюстрація, натхненна Старим Батумі","Художнє бачення нічного Батумі зі світловими смугами","Ілюстрація ШІ напису I ❤️ BATUMI серед пальм на заході сонця","Ілюстрація аджарської кухні: хачапурі та хінкалі","Художня панорама узбережжя, натхненна Батумі"],
    ka: ["მომავალი ბათუმის მხატვრული ხედვა: კუნძული და მარინა","ძველი ბათუმით შთაგონებული ილუსტრაცია","ღამის ბათუმის მხატვრული ხედვა სინათლის ზოლებით","AI ილუსტრაცია წარწერისა I ❤️ BATUMI პალმებს შორის მზის ჩასვლისას","აჭარული სამზარეულოს ილუსტრაცია: ხაჭაპური და ხინკალი","ბათუმით შთაგონებული სანაპიროს მხატვრული პანორამა"],
    es: ["Visión artística del futuro de Batumi: isla y puerto deportivo","Ilustración inspirada en el casco antiguo de Batumi","Visión artística de Batumi de noche con estelas de luz","Ilustración de IA del letrero I ❤️ BATUMI entre palmeras al atardecer","Ilustración de la cocina de Ayaria: jachapuri y jinkali","Panorama artístico de la costa inspirado en Batumi"],
    tr: ["Batum'un geleceğinin sanatsal tasviri: ada ve marina","Eski Batum'dan esinlenen görsel","Işık izleriyle gece Batum'un sanatsal tasviri","Gün batımında palmiyeler arasında I ❤️ BATUMI tabelasının yapay zekâ görseli","Acara mutfağı görseli: haçapuri ve hinkali","Batum'dan esinlenen sanatsal kıyı panoraması"],
    ar: ["تصور فني لمستقبل باتومي: جزيرة ومرسى","رسم مستوحى من باتومي القديمة","تصور فني لباتومي ليلاً مع مسارات الأضواء","رسم بالذكاء الاصطناعي للافتة I ❤️ BATUMI بين أشجار النخيل عند الغروب","رسم لمطبخ أدجارا: خاتشابوري وخينكالي","بانوراما فنية للساحل مستوحاة من باتومي"],
    he: ["חזון אמנותי של בטומי העתידית: אי ומרינה","איור בהשראת בטומי העתיקה","חזון אמנותי של בטומי בלילה עם שובל אורות","איור בינה מלאכותית של השלט I ❤️ BATUMI בין דקלים בשקיעה","איור המטבח האצ׳רי: חצ׳פורי וחינקלי","פנורמה אמנותית של החוף בהשראת בטומי"],
    de: ["Künstlerische Zukunftsvision von Batumi: Insel und Marina","Illustration inspiriert von der Altstadt Batumis","Künstlerische Vision von Batumi bei Nacht mit Lichtspuren","KI-Illustration des Schriftzugs I ❤️ BATUMI zwischen Palmen bei Sonnenuntergang","Illustration der adscharischen Küche: Chatschapuri und Chinkali","Künstlerisches Küstenpanorama inspiriert von Batumi"],
  };
  return scenes.map(([file, pl, en, portrait], index) => ({
    file: `${file}.webp`,
    width: 1672,
    height: 941,
    alt: locale === "pl" ? pl : locale === "en" ? en : alternatives[locale][index],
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
