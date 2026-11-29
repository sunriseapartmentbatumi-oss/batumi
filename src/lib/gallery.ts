// Manifest galerii. Aby dodać/podmienić zdjęcie: wrzuć plik do public/galeria/ i dopisz wpis (kolejność = kolejność na stronie).
// hero: true = zdjęcie w sliderze nagłówka strony głównej (kolejność jak na liście).
// width/height to wymiary pliku w pikselach; alt opisuje wyłącznie to, co widać na zdjęciu.
export type GalleryPhoto = { file: string; width: number; height: number; alt: string; hero?: boolean };

export const galleryPhotos: readonly GalleryPhoto[] = [
  { file: "apartament-widok-ogolny.jpg", width: 1600, height: 1125, alt: "Wnętrze apartamentu: kanapa i fotel przy drewnianej ściance z lameli, w głębi łóżko i duże okno z balkonem", hero: true },
  { file: "przedpokoj.jpg", width: 1600, height: 939, alt: "Przedpokój z drewnianą podłogą, wieszakiem i ławką; po lewej łazienka, w głębi sypialnia z oknem" },
  { file: "sypialnia-okno.jpg", width: 1600, height: 972, alt: "Sypialnia z dużym łóżkiem, tapicerowanym zagłówkiem i granatowymi zasłonami przy przeszklonych drzwiach balkonowych", hero: true },
  { file: "sypialnia-lozko.jpg", width: 1600, height: 901, alt: "Duże łóżko z białą pościelą i tapicerowanym zagłówkiem, obok szafka nocna i niebieska ścianka z lameli", hero: true },
  { file: "sypialnia-lamele.jpg", width: 1600, height: 901, alt: "Łóżko z białą pościelą widziane od strony wejścia, z niebieską ruchomą ścianką z pionowych lameli" },
  { file: "sypialnia-wezglowie.jpg", width: 1600, height: 985, alt: "Zagłówek łóżka z panelami tapicerowanymi, dwie poduszki, gniazdka przy łóżku i granatowa zasłona" },
  { file: "sypialnia-telewizor.jpg", width: 1600, height: 922, alt: "Łóżko z białą pościelą, telewizor na ścianie i niebieska ścianka z lameli" },
  { file: "strefa-dzienna.jpg", width: 1600, height: 901, alt: "Strefa dzienna: niebieski fotel, drewniany stolik z koszykiem, kanapa i duże lustro na ścianie", hero: true },
  { file: "strefa-dzienna-kanapa.jpg", width: 1600, height: 901, alt: "Rozkładana kanapa, drewniany stolik i niebieski fotel przy ściance z lameli; w tle łóżko" },
  { file: "aneks-kanapa.jpg", width: 1600, height: 901, alt: "Aneks kuchenny w białej zabudowie, przed nim stolik, niebieski fotel i kanapa", hero: true },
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
