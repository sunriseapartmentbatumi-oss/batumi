import type { Content } from "@/lib/i18n";
import type { ExtraLocale } from "@/lib/languages";
import { extraText, type ExtraText } from "@/lib/extra-translations";
import { apartmentArea, stayHours, specialOfferSummary } from "@/lib/site";
import { contentEn } from "@/lib/content-en";
import { uk } from "./content-extra-uk";
import { ka } from "./content-extra-ka";
import { es } from "./content-extra-es";
import { tr } from "./content-extra-tr";
import { ar } from "./content-extra-ar";
import { he } from "./content-extra-he";
import { de } from "./content-extra-de";
import { fr } from "./content-extra-fr";
import { ja } from "./content-extra-ja";
import { zh } from "./content-extra-zh";
import { nb } from "./content-extra-nb";

type Pair = readonly [string, string];
type Triple = readonly [string, string, string];
type Quad = readonly [string, string, string, string];
type Five = readonly [string, string, string, string, string];

// Each tuple has exactly the same order and cardinality as its canonical section.
// Named keys keep the translators' content separate from unchanged structural data.
export type ContentCopy = {
  arrival: string;
  hero: Triple; // description, details, number of guests
  space: Triple;
  equipment: { items: Five; note: string };
  included: Triple;
  benefits: Quad; // three descriptions, final note
  faq: readonly [Pair, Pair, Pair, Pair, Pair, Pair, Pair, Pair, Pair, Pair];
  rules: { children: Quad; arrival: Triple }; // title + paragraphs, common arrival note inserted below
  directions: readonly [Quad, Quad];
  area: Pair;
  guide: {
    intro: string;
    items: readonly [Quad, Quad, Quad, Quad, Quad, Quad]; // title, description, alt, source label
    more: string;
  };
  tour: string;
};

const copy: Record<ExtraLocale, ContentCopy> = { uk, ka, es, tr, ar, he, de, fr, ja, zh, nb };

export function getExtraContent(locale: ExtraLocale): Content {
  const c = copy[locale];
  const x = (key: ExtraText) => extraText(locale, key, "");
  const vars = {
    area: String(apartmentArea.interiorM2),
    balcony: String(apartmentArea.balconyM2),
    in: stayHours.checkIn,
    out: stayHours.checkOut,
    offer: specialOfferSummary(locale),
    ask: x("ask"),
  };
  const t = (value: string): string => value.replace(/\{(area|balcony|in|out|offer|ask)\}/g, (_, key: keyof typeof vars) => vars[key]);
  const texts = (values: readonly string[]) => values.map(t);
  const arrivalNote = t(c.arrival);

  return {
    arrivalNote,
    hero: {
      title: x("hero"), text: t(c.hero[0]), text2: t(c.hero[1]), cta: x("ask"),
      facts: [
        { label: x("size"), value: `${x("approx")} ${apartmentArea.interiorM2} m² + ${x("balcony")} ${apartmentArea.balconyM2} m²` },
        { label: x("floor"), value: "13" },
        { label: x("guests"), value: c.hero[2] },
        { label: x("view"), value: x("caucasus") },
      ],
    },
    space: { title: x("space"), paragraphs: texts(c.space) },
    equipment: { title: x("equipment"), items: texts(c.equipment.items), note: t(c.equipment.note) },
    included: { title: x("included"), paragraphs: texts(c.included) },
    guestBenefits: {
      title: x("benefits"),
      items: (["sababa", "driver", "help"] as const).map((key, index) => ({ title: x(key), text: t(c.benefits[index]) })),
      note: t(c.benefits[3]),
    },
    faq: { title: x("faq"), items: c.faq.map(([question, answer]) => ({ question: t(question), answer: t(answer) })) },
    rules: { title: x("rules"), sections: [
      { title: t(c.rules.children[0]), paragraphs: texts(c.rules.children.slice(1)) },
      { title: t(c.rules.arrival[0]), paragraphs: [arrivalNote, ...texts(c.rules.arrival.slice(1))] },
    ] },
    directions: { title: x("directions"), sections: c.directions.map(([title, ...paragraphs]) => ({ title: t(title), paragraphs: texts(paragraphs) })) },
    area: { title: x("area"), paragraphs: texts(c.area) },
    guide: { title: x("guide"), intro: t(c.guide.intro), items: contentEn.guide.items.map((item, index) => {
      const [title, text, alt, sourceLabel] = c.guide.items[index];
      return { ...item, title: t(title), text: t(text), alt: t(alt), sourceLabel: t(sourceLabel) };
    }), more: t(c.guide.more) },
    tour: { title: x("walkthrough"), text: t(c.tour) },
    gallery: { title: x("gallery") },
    cta: { title: x("ask"), text: x("confirmation") },
  };
}
