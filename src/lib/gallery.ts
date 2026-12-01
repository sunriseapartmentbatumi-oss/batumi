import { heroAltEn, photoAltEn, roomEn } from "@/lib/gallery-en";
import type { Locale } from "@/lib/i18n";

// Manifest galerii. Aby dodać/podmienić zdjęcie: wrzuć opracowany plik do public/galeria-retusz/ (oryginały: public/galeria/) i dopisz wpis (kolejność = kolejność na stronie).
// width/height to wymiary pliku w pikselach; alt opisuje wyłącznie to, co widać na zdjęciu.
export type GalleryPhoto = { file: string; width: number; height: number; alt: string };

export const galleryPhotos: readonly GalleryPhoto[] = [
  { file: "apartament-widok-ogolny.jpg", width: 1495, height: 1052, alt: "Wnętrze apartamentu: kanapa i fotel przy drewnianej ściance z lameli, w głębi łóżko i duże okno z balkonem" },
  { file: "sypialnia-okno.jpg", width: 1609, height: 977, alt: "Sypialnia z dużym łóżkiem, tapicerowanym zagłówkiem i granatowymi zasłonami przy przeszklonych drzwiach balkonowych" },
  { file: "balkon-4.jpg", width: 1448, height: 1086, alt: "Górskie pasmo nad zabudową Batumi — widok z balkonu, opracowanie AI" },
  { file: "aneks-blat.jpg", width: 1590, height: 989, alt: "Aneks kuchenny: płyta grzewcza, zlew, bateria, okap i czajnik na ciemnym blacie" },
  { file: "prysznic.jpg", width: 942, height: 1670, alt: "Prysznic z deszczownicą, baterią podtynkową, słuchawką prysznicową i narożną półką, ściany z jasnych płytek" },
  { file: "strefa-dzienna.jpg", width: 1671, height: 941, alt: "Strefa dzienna: niebieski fotel, drewniany stolik z koszykiem, kanapa i duże lustro na ścianie" },
  { file: "sypialnia-lozko.jpg", width: 1672, height: 941, alt: "Duże łóżko z białą pościelą i tapicerowanym zagłówkiem, obok szafka nocna i niebieska ścianka z lameli" },
  { file: "balkon-3.jpg", width: 1448, height: 1086, alt: "Szeroki widok okolicy, budów i gór z balkonu — opracowanie AI" },
  { file: "przedpokoj.jpg", width: 1637, height: 961, alt: "Przedpokój z drewnianą podłogą, wieszakiem i ławką; po lewej łazienka, w głębi sypialnia z oknem" },
  { file: "lazienka-suszarka.jpg", width: 941, height: 1671, alt: "Łazienka z umywalką, podświetlanym lustrem i suszarką do włosów zamontowaną na ścianie" },
  { file: "aneks-kanapa.jpg", width: 1671, height: 941, alt: "Aneks kuchenny w białej zabudowie, przed nim stolik, niebieski fotel i kanapa" },
  { file: "sypialnia-wezglowie.jpg", width: 1599, height: 984, alt: "Zagłówek łóżka z panelami tapicerowanymi, dwie poduszki, gniazdka przy łóżku i granatowa zasłona" },
  { file: "strefa-dzienna-kanapa.jpg", width: 1671, height: 941, alt: "Rozkładana kanapa, drewniany stolik i niebieski fotel przy ściance z lameli; w tle łóżko" },
  { file: "balkon-2.jpg", width: 1448, height: 1086, alt: "Panorama gór i okolicy z dźwigami na pierwszym planie — opracowanie AI" },
  { file: "sypialnia-telewizor.jpg", width: 1652, height: 952, alt: "Łóżko z białą pościelą, telewizor na ścianie i niebieska ścianka z lameli" },
  { file: "aneks-kuchenny.jpg", width: 1640, height: 959, alt: "Biała zabudowa z aneksem kuchennym, kanapa, stolik z koszykiem i niebieski fotel" },
  { file: "sypialnia-lamele.jpg", width: 1672, height: 941, alt: "Łóżko z białą pościelą widziane od strony wejścia, z niebieską ruchomą ścianką z pionowych lameli" },
  { file: "balkon-1.jpg", width: 1086, height: 1448, alt: "Ośnieżone góry za zabudową Batumi i dźwigami — widok z balkonu, opracowanie AI" },
];

// Pokoje do „spaceru”. photos = nazwy plików z galleryPhotos (bez duplikowania plików).
// video: opcjonalny klip w public/galeria/ (np. "sypialnia.mp4") – bez wpisu nic się nie renderuje.
// panorama: opcjonalny adres https osadzanej panoramy 360° – bez wpisu nic się nie renderuje.
// Opisy tylko z potwierdzonych treści (42 m², balkon ok. 6 m², łóżko 200 × 220 cm, kanapa, lamelowa ścianka).
export type Room = {
  id: string;
  name: string;
  description: string;
  photos: readonly string[];
  video?: string;
  panorama?: string;
};

export const rooms: readonly Room[] = [
  {
    id: "przedpokoj",
    name: "Przedpokój",
    description: "Wejście do apartamentu: wieszak i ławka. Po jednej stronie drzwi do łazienki, dalej część sypialniana z oknem.",
    photos: ["przedpokoj.jpg"],
  },
  {
    id: "dzienna",
    name: "Część dzienna",
    description: "Kanapa (rozkładana – pomieści jednego dorosłego lub maksymalnie dwoje dzieci), fotel, stolik i duże lustro. Od sypialni oddziela ją ruchoma ścianka z pionowych lameli.",
    photos: ["apartament-widok-ogolny.jpg", "strefa-dzienna.jpg", "strefa-dzienna-kanapa.jpg"],
  },
  {
    id: "sypialnia",
    name: "Sypialnia",
    description: "Duże łóżko 200 × 220 cm z tapicerowanym zagłówkiem, telewizor i przeszklone drzwi na balkon.",
    photos: ["sypialnia-okno.jpg", "sypialnia-lozko.jpg", "sypialnia-wezglowie.jpg", "sypialnia-lamele.jpg", "sypialnia-telewizor.jpg"],
  },
  {
    id: "aneks",
    name: "Aneks kuchenny",
    description: "Zabudowa z płytą grzewczą, okapem, zlewem i czajnikiem. W aneksie nie ma piekarnika, mikrofalówki ani ekspresu do kawy.",
    photos: ["aneks-kanapa.jpg", "aneks-kuchenny.jpg", "aneks-blat.jpg"],
  },
  {
    id: "lazienka",
    name: "Łazienka",
    description: "Prysznic z deszczownicą, umywalka i podświetlane lustro. Na ścianie przy umywalce znajduje się suszarka do włosów do dyspozycji gości.",
    photos: ["prysznic.jpg", "lazienka-suszarka.jpg"],
  },
  {
    id: "balkon",
    name: "Balkon i widok",
    description: "Balkon o powierzchni około 6 m² z widokiem na góry Kaukazu. Ujęcia opracowano AI: uwydatniono i lekko powiększono góry; skala widoku ma charakter poglądowy. W okolicy widoczne są trwające budowy.",
    photos: ["balkon-4.jpg", "balkon-3.jpg", "balkon-2.jpg", "balkon-1.jpg"],
  },
];

// Zdjęcia ilustracyjne Batumi do slidera w nagłówku (nie przedstawiają apartamentu). Pliki w public/batumi/.
// Wszystkie z Wikimedia Commons na wolnych licencjach – autor, link do strony pliku i licencja są wymagane (atrybucja widoczna na stronie).
export type HeroPhoto = {
  file: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
};

const CC_BY_2 = "https://creativecommons.org/licenses/by/2.0/";
const CC_BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";

export const heroPhotos: readonly HeroPhoto[] = [
  { file: "bulwar-z-lotu-ptaka.webp", width: 1920, height: 1440, alt: "Widok z góry na bulwar w Batumi: aleje z palmami, ścieżka rowerowa, budynek z kolumnami i plaża nad Morzem Czarnym", author: "polinakoshkadelik", source: "https://commons.wikimedia.org/wiki/File:Batumi_littoral_boulevard_aerial_view.jpg", license: "CC BY 2.0", licenseUrl: CC_BY_2 },
  { file: "zachod-wieza-alfabetu.webp", width: 1920, height: 1280, alt: "Wieżowce Batumi i Wieża Alfabetu na tle kolorowego nieba o zachodzie słońca", author: "Dmitry A. Mottl", source: "https://commons.wikimedia.org/wiki/File:Batumi_sunset.jpg", license: "CC BY-SA 4.0", licenseUrl: CC_BY_SA_4 },
  { file: "kolumnada-bulwar.webp", width: 1920, height: 1079, alt: "Biała kolumnada w parku nadmorskim w Batumi widziana z góry, w tle morze", author: "Sosotedrd", source: "https://commons.wikimedia.org/wiki/File:Batumi_Boulevard_Colonnades.jpg", license: "CC BY-SA 4.0", licenseUrl: CC_BY_SA_4 },
  { file: "morze-plaza-panorama.webp", width: 1920, height: 1277, alt: "Kamienista plaża i Morze Czarne o zachodzie słońca, na horyzoncie sylwetka Batumi", author: "Lex Kravetski", source: "https://commons.wikimedia.org/wiki/File:Batumi_skyline_as_seen_from_Mtsvane_Kontskhi_cape.jpg", license: "CC BY 2.0", licenseUrl: CC_BY_2 },
  { file: "latarnia-diabelski-mlyn-noc.webp", width: 1920, height: 1280, alt: "Nocna iluminacja w Batumi: podświetlona latarnia morska i diabelski młyn na bulwarze", author: "Zysko serhii", source: "https://commons.wikimedia.org/wiki/File:Lighthouse_and_Ferris_wheel.jpg", license: "CC BY-SA 4.0", licenseUrl: CC_BY_SA_4 },
];

// Wersje zlokalizowane (PL = manifest, EN = nadpisanie opisów z gallery-en.ts).
export function getGalleryPhotos(locale: Locale): readonly GalleryPhoto[] {
  return locale === "en" ? galleryPhotos.map((p) => ({ ...p, alt: photoAltEn[p.file] ?? p.alt })) : galleryPhotos;
}

export function getRooms(locale: Locale): readonly Room[] {
  return locale === "en" ? rooms.map((r) => ({ ...r, ...(roomEn[r.id] ?? {}) })) : rooms;
}

export function getHeroPhotos(locale: Locale): readonly HeroPhoto[] {
  return locale === "en" ? heroPhotos.map((p) => ({ ...p, alt: heroAltEn[p.file] ?? p.alt })) : heroPhotos;
}
