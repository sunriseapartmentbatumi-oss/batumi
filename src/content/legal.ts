import { legalRu } from "./legal-ru";
import { specialOfferSummary } from "@/lib/site";
import { HOLD_HOURS } from "@/lib/booking/policy";

// Jedno źródło treści regulaminu i polityki prywatności (popup w formularzu, docs/stage-0/pytania_do_wlasciciela.md).
// PROJEKT – wymaga zatwierdzenia przez właściciela i weryfikacji prawnika; to nie jest porada prawna.
export const LEGAL_VERSION = "draft-2026-12-29";

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; draftBanner: string; sections: LegalSection[] };
export type LegalKind = "terms" | "privacy";
export type LegalLocale = "pl" | "en" | "ru";

const FILL_PL = "[DO UZUPEŁNIENIA]";
const TBC_PL = "[DO POTWIERDZENIA]";
const FILL_EN = "[TO BE FILLED IN]";
const TBC_EN = "[TO BE CONFIRMED]";

export const LEGAL: Record<LegalLocale, Record<LegalKind, LegalDoc>> = {
  ru: legalRu,
  pl: {
    terms: {
      title: "Regulamin (projekt)",
      draftBanner: "PROJEKT – do zatwierdzenia przez właściciela. Treść wymaga weryfikacji prawnej i nie jest poradą prawną.",
      sections: [
        { heading: "1. Postanowienia ogólne", paragraphs: [
          "Serwis dotyczy krótkoterminowego wynajmu jednego apartamentu w Batumi (Gruzja).",
          `Wynajmujący: ${FILL_PL} (imię i nazwisko lub nazwa, adres, dane kontaktowe).`,
        ] },
        { heading: "2. Zapytanie o rezerwację i blokada terminu", paragraphs: [
          "Wysłanie formularza jest zapytaniem o rezerwację, a nie potwierdzoną rezerwacją. Wynajmujący potwierdza dostępność i warunki.",
          `Po wysłaniu formularza termin jest tymczasowo blokowany na ${HOLD_HOURS} godzin. Jeśli w tym czasie zapytanie nie zostanie potwierdzone, blokada wygasa.`,
        ] },
        { heading: "3. Ceny i płatności", paragraphs: [
          specialOfferSummary("pl"),
          `Ceny pozostałych terminów, opłaty dodatkowe, zaliczka i terminy płatności: ${TBC_PL}. Płatność online nie jest obecnie dostępna.`,
        ] },
        { heading: "4. Anulowanie rezerwacji", paragraphs: [`Zasady anulowania i los zaliczki: ${TBC_PL}.`] },
        { heading: "5. Zasady pobytu", paragraphs: [
          "Apartament może zajmować najwyżej 3 dorosłych albo 2 dorosłych i 2 dzieci.",
          `Godziny zameldowania i wymeldowania, zasady domowe, kaucja: ${TBC_PL}.`,
        ] },
        { heading: "6. Odpowiedzialność i prawo właściwe", paragraphs: [`Zakres odpowiedzialności, prawo właściwe i sposób rozstrzygania sporów: ${TBC_PL}.`] },
        { heading: "7. Kontakt", paragraphs: ["Dane kontaktowe znajdują się na stronie Kontakt."] },
      ],
    },
    privacy: {
      title: "Polityka prywatności (projekt)",
      draftBanner: "PROJEKT – do zatwierdzenia przez właściciela. Treść wymaga weryfikacji prawnej i nie jest poradą prawną.",
      sections: [
        { heading: "1. Administrator danych", paragraphs: [`${FILL_PL} (imię i nazwisko lub nazwa, adres, kontakt w sprawach danych osobowych).`] },
        { heading: "2. Jakie dane zbieramy", paragraphs: [
          "W formularzu rezerwacji: imię, nazwisko, adres e-mail, numer telefonu, treść wiadomości, wybrane daty pobytu, liczba gości oraz informacja o zaakceptowaniu regulaminu i polityki prywatności (wraz z wersją i czasem zgody).",
          `Dane techniczne służące ochronie formularza przed nadużyciami: ${TBC_PL}.`,
        ] },
        { heading: "3. Cele i podstawy przetwarzania", paragraphs: [
          "Obsługa zapytania o rezerwację i kontakt z gościem (art. 6 ust. 1 lit. b RODO).",
          "Wykonanie obowiązków prawnych, np. rachunkowych (art. 6 ust. 1 lit. c RODO) – jeśli dotyczy.",
          "Zabezpieczenie serwisu i dochodzenie roszczeń (art. 6 ust. 1 lit. f RODO).",
        ] },
        { heading: "4. Odbiorcy danych", paragraphs: [
          "Dane są przetwarzane przez dostawców usług technicznych: Supabase (baza danych), Vercel (hosting) i Resend (powiadomienia e-mail).",
          `Przekazywanie danych poza Europejski Obszar Gospodarczy i zabezpieczenia: ${TBC_PL}.`,
        ] },
        { heading: "5. Okres przechowywania", paragraphs: [`Okres przechowywania danych rezerwacji: ${TBC_PL}.`] },
        { heading: "6. Prawa osoby, której dane dotyczą", paragraphs: [
          "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu, a także prawo wniesienia skargi do organu nadzorczego.",
          "Aby skorzystać z tych praw, skontaktuj się z administratorem (dane w pkt 1).",
        ] },
        { heading: "7. Pliki cookies i analityka", paragraphs: [`Obecnie serwis nie korzysta z analityki; zasady cookies: ${TBC_PL}.`] },
      ],
    },
  },
  en: {
    terms: {
      title: "Terms and conditions (draft)",
      draftBanner: "DRAFT – to be approved by the owner. The text needs legal review and is not legal advice.",
      sections: [
        { heading: "1. General", paragraphs: [
          "This website concerns the short-term rental of a single apartment in Batumi (Georgia).",
          `Host: ${FILL_EN} (name, address, contact details).`,
        ] },
        { heading: "2. Booking request and date hold", paragraphs: [
          "Submitting the form is a booking request, not a confirmed booking. The host confirms availability and conditions.",
          `After you submit the form, the dates are provisionally held for ${HOLD_HOURS} hours. If the request is not confirmed within that time, the hold expires.`,
        ] },
        { heading: "3. Prices and payments", paragraphs: [
          specialOfferSummary("en"),
          `Prices for other dates, additional fees, deposit and payment deadlines: ${TBC_EN}. Online payment is not currently available.`,
        ] },
        { heading: "4. Cancellation", paragraphs: [`Cancellation rules and the fate of the deposit: ${TBC_EN}.`] },
        { heading: "5. Rules of stay", paragraphs: [
          "The apartment may be occupied by at most 3 adults, or 2 adults and 2 children.",
          `Check-in and check-out times, house rules, security deposit: ${TBC_EN}.`,
        ] },
        { heading: "6. Liability and governing law", paragraphs: [`Scope of liability, governing law and dispute resolution: ${TBC_EN}.`] },
        { heading: "7. Contact", paragraphs: ["Contact details are on the Contact page."] },
      ],
    },
    privacy: {
      title: "Privacy policy (draft)",
      draftBanner: "DRAFT – to be approved by the owner. The text needs legal review and is not legal advice.",
      sections: [
        { heading: "1. Data controller", paragraphs: [`${FILL_EN} (name, address, contact for personal data matters).`] },
        { heading: "2. Data we collect", paragraphs: [
          "In the booking form: first name, last name, e-mail address, phone number, message, selected stay dates, number of guests, and your acceptance of the terms and privacy policy (with the version and time of consent).",
          `Technical data used to protect the form against abuse: ${TBC_EN}.`,
        ] },
        { heading: "3. Purposes and legal bases", paragraphs: [
          "Handling the booking request and contacting the guest (Art. 6(1)(b) GDPR).",
          "Meeting legal obligations, e.g. accounting (Art. 6(1)(c) GDPR) – where applicable.",
          "Securing the website and establishing or defending claims (Art. 6(1)(f) GDPR).",
        ] },
        { heading: "4. Recipients", paragraphs: [
          "Data is processed by technical service providers: Supabase (database), Vercel (hosting) and Resend (e-mail notifications).",
          `Transfers outside the European Economic Area and safeguards: ${TBC_EN}.`,
        ] },
        { heading: "5. Retention", paragraphs: [`Retention period for booking data: ${TBC_EN}.`] },
        { heading: "6. Your rights", paragraphs: [
          "You have the right of access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a supervisory authority.",
          "To exercise these rights, contact the controller (details in section 1).",
        ] },
        { heading: "7. Cookies and analytics", paragraphs: [`The website currently uses no analytics; cookie rules: ${TBC_EN}.`] },
      ],
    },
  },
};
