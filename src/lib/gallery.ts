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
