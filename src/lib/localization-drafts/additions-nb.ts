// Coverage for the calendar additions introduced after the original FR/JA/ZH translation worksheet.
export const nbHolidayAdditions = {
  "Victory in 1945": "Seieren i 1945",
  "National Day of France": "Frankrikes nasjonaldag",
  "Armistice Day 1918": "Våpenstillstandsdagen 1918",
  "Abolition of slavery": "Avskaffelsen av slaveriet",
  "Coming of Age Day": "Myndighetsdagen",
  "National Foundation Day": "Statens grunnleggelsesdag",
  "Emperor's Birthday": "Keiserens fødselsdag",
  "Vernal Equinox Day": "Vårjevndøgn",
  "Shōwa Day": "Shōwa-dagen",
  "Greenery Day": "Naturens dag",
  "Children's Day": "Barnas dag",
  "Marine Day": "Havets dag",
  "Mountain Day": "Fjellenes dag",
  "Respect for the Aged Day": "Dagen for respekt for eldre",
  "Autumnal Equinox Day": "Høstjevndøgn",
  "Sports Day": "Idrettens dag",
  "Culture Day": "Kulturens dag",
  "Labour Thanksgiving Day": "Arbeidets takkedag",
  "Spring Festival": "Kinesisk nyttår (vårfestivalen)",
  "Qingming Festival": "Qingming-festivalen",
  "Dragon Boat Festival": "Dragebåtfestivalen",
  "Mid-Autumn Festival": "Midthøstfestivalen",
  "National Day of China": "Kinas nasjonaldag",
  "selected municipalities in Alsace-Moselle": "utvalgte kommuner i Alsace-Moselle",
  "Alsace-Moselle": "Alsace-Moselle",
  "Mayotte": "Mayotte",
  "Martinique": "Martinique",
  "Guadeloupe and Saint Martin": "Guadeloupe og Saint-Martin",
  "French Guiana": "Fransk Guyana",
  "Saint Barthélemy": "Saint-Barthélemy",
  "Réunion": "Réunion",
} as const;

export const nbHolidayKinds = {
  regional: "regional",
  observed: "erstatningsfridag",
  "half-day": "halv dag",
  indicative: "veiledende",
  observance: "merkedag",
} as const;

export const nbHolidayCountryNote =
  "Frankrike: utvalgte regionale og oversjøiske helligdager er også inkludert. Fastlands-Kina: de fullstendige offisielle ferieperiodene er markert; 31.01, 14.02, 08.05, 26.09 og 09.10 er erstatningsarbeidsdager og markeres ikke som helligdager.";

export const nbLocaleMetadata = { name: "Norsk (bokmål)", country: "NO", intl: "nb-NO", dir: "ltr" } as const;

export const nbDynamic = {
  nights: (n: number, count: string) => `${count} ${n === 1 ? "natt" : "netter"}`,
  minStay: (n: number) => `Minste opphold: ${n} ${n === 1 ? "natt" : "netter"}`,
  season: (a: string, b: string) => `Vi tar imot bestillinger for sesongen fra ${a} til ${b}`,
  holdSuffix: " (lokal tid i Batumi)",
  priceUnknown: "Pris for disse datoene: avtal med vertskapet.",
  price: "Leie av leiligheten: {total} USD ({n} netter × {rate} USD).",
  planCaption: "KI-illustrasjon · ikke i målestokk",
} as const;
