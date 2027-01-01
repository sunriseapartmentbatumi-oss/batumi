import type { newLocaleErrors } from "../not-found-text-fr-ja-zh";

export const nbErrors = {
  "title": "404 – Her var det tomt",
  "lead": "Selv en georgier vet ikke hvor det ble av.",
  "note": "Siden du leter etter finnes ikke eller er flyttet.",
  "home": "Tilbake til forsiden",
  "book": "Bestill datoene dine",
  "alt": "Illustrasjon: en smilende mann i beret trekker på skuldrene. Snakkeboblen sier på georgisk: Jeg vet ikke.",
  "errorTitle": "Det oppstod en feil",
  "errorNote": "Prøv igjen om et øyeblikk. Hvis problemet vedvarer, skriv til oss.",
  "retry": "Prøv igjen"
} satisfies Record<keyof typeof newLocaleErrors, string>;
