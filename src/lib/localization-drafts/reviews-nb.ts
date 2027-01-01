import type { newLocaleReviews } from "../reviews/ui-fr-ja-zh";

export const nbReviews = {
  "title": "Anmeldelser",
  "intro": "Har du egen erfaring med Sunrise Apartment Batumi? Del anmeldelsen din.",
  "note": "Anmeldelser modereres før publisering. Forfatterne bekreftes ikke mot bestillingsdata.",
  "latest": "Siste publiserte anmeldelser",
  "loading": "Laster anmeldelser …",
  "empty": "Ingen anmeldelser er publisert ennå.",
  "unavailable": "Anmeldelser er midlertidig utilgjengelige. Prøv igjen senere.",
  "retry": "Oppdater",
  "form": "Skriv en anmeldelse",
  "name": "Kallenavn (valgfritt)",
  "rating": "Vurdering (1 til 5)",
  "text": "Din anmeldelse (10–1500 tegn)",
  "consent": "Du godtar at anmeldelsen og valgt kallenavn publiseres etter moderering. Ikke oppgi etternavn, kontaktopplysninger eller andre private opplysninger.",
  "privacy": "Personvernerklæring",
  "close": "Lukk",
  "submit": "Send anmeldelse",
  "submitting": "Sender …",
  "submitted": "Takk! Anmeldelsen din venter på moderering.",
  "invalid": "Sjekk vurderingen, lengden og samtykket. Ikke oppgi kontaktopplysninger eller lenker.",
  "rateLimited": "Grensen for antall anmeldelser er nådd. Prøv igjen en annen gang.",
  "anonymous": "Anonym"
} satisfies Record<keyof typeof newLocaleReviews.fr, string>;
