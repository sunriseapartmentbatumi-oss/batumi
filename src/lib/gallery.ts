import { heroAltEn, photoAltEn, roomEn } from "@/lib/gallery-en";
import type { Locale } from "@/lib/i18n";

// Manifest galerii. Aby dodać/podmienić zdjęcie: wrzuć plik do public/galeria/ i dopisz wpis (kolejność = kolejność na stronie).
// width/height to wymiary pliku w pikselach; alt opisuje wyłącznie to, co widać na zdjęciu.
export type GalleryPhoto = { file: string; width: number; height: number; alt: string };

export const galleryPhotos: readonly GalleryPhoto[] = [
  { file: "apartament-widok-ogolny.jpg", width: 1600, height: 1125, alt: "Wnętrze apartamentu: kanapa i fotel przy drewnianej ściance z lameli, w głębi łóżko i duże okno z balkonem" },
  { file: "przedpokoj.jpg", width: 1600, height: 939, alt: "Przedpokój z drewnianą podłogą, wieszakiem i ławką; po lewej łazienka, w głębi sypialnia z oknem" },
  { file: "sypialnia-okno.jpg", width: 1600, height: 972, alt: "Sypialnia z dużym łóżkiem, tapicerowanym zagłówkiem i granatowymi zasłonami przy przeszklonych drzwiach balkonowych" },
  { file: "sypialnia-lozko.jpg", width: 1600, height: 901, alt: "Duże łóżko z białą pościelą i tapicerowanym zagłówkiem, obok szafka nocna i niebieska ścianka z lameli" },
  { file: "sypialnia-lamele.jpg", width: 1600, height: 901, alt: "Łóżko z białą pościelą widziane od strony wejścia, z niebieską ruchomą ścianką z pionowych lameli" },
  { file: "sypialnia-wezglowie.jpg", width: 1600, height: 985, alt: "Zagłówek łóżka z panelami tapicerowanymi, dwie poduszki, gniazdka przy łóżku i granatowa zasłona" },
  { file: "sypialnia-telewizor.jpg", width: 1600, height: 922, alt: "Łóżko z białą pościelą, telewizor na ścianie i niebieska ścianka z lameli" },
  { file: "strefa-dzienna.jpg", width: 1600, height: 901, alt: "Strefa dzienna: niebieski fotel, drewniany stolik z koszykiem, kanapa i duże lustro na ścianie" },
  { file: "strefa-dzienna-kanapa.jpg", width: 1600, height: 901, alt: "Rozkładana kanapa, drewniany stolik i niebieski fotel przy ściance z lameli; w tle łóżko" },
  { file: "aneks-kanapa.jpg", width: 1600, height: 901, alt: "Aneks kuchenny w białej zabudowie, przed nim stolik, niebieski fotel i kanapa" },
  { file: "aneks-kuchenny.jpg", width: 1600, height: 936, alt: "Biała zabudowa z aneksem kuchennym, kanapa, stolik z koszykiem i niebieski fotel" },
  { file: "aneks-blat.jpg", width: 1226, height: 763, alt: "Aneks kuchenny: płyta grzewcza, zlew, bateria, okap i czajnik na ciemnym blacie" },
  { file: "prysznic.jpg", width: 902, height: 1600, alt: "Prysznic z deszczownicą, baterią podtynkową, słuchawką prysznicową i narożną półką, ściany z jasnych płytek" },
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
    photos: ["sypialnia-okno.jpg", "sypialnia-lozko.jpg", "sypialnia-lamele.jpg", "sypialnia-wezglowie.jpg", "sypialnia-telewizor.jpg"],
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
    description: "Prysznic z deszczownicą; w wyposażeniu także suszarka do włosów.",
    photos: ["prysznic.jpg"],
  },
  {
    id: "balkon",
    name: "Balkon i widok",
    description: "Balkon o powierzchni około 6 m² z widokiem na góry Kaukazu. Zdjęcia balkonu dodamy wkrótce.",
    photos: [],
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
