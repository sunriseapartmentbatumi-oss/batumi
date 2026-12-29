export const insuranceProviders = [
  {
    name: "Allianz",
    tone: "blue",
    url: "https://www.allianz.pl/pl_PL/kalkulator-ubezpieczenia-turystycznego.html?affiliateNumber=238918",
    affiliate: true,
    images: [
      "allianz-01-spacer.webp",
      "allianz-02-przygoda.webp",
      "allianz-03-morze.webp",
      "allianz-04-rodzina.webp",
      "allianz-05-plaza.webp",
    ],
  },
  {
    name: "Generali",
    tone: "red",
    url: "https://form.moje.generali.pl/ubezpieczenia-podrozne/zagraniczne/1795857",
    affiliate: false,
    images: [
      "generali-01-mapa.webp",
      "generali-02-lotnisko.webp",
      "generali-03-fotografia.webp",
      "generali-04-lody.webp",
      "generali-05-marina.webp",
    ],
  },
] as const;

export const INSURANCE_ROTATION_MS = 6000;
export const INSURANCE_IMAGE_BASE = "/insurance/";
