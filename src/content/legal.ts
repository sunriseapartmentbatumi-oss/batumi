import { legalRu } from "./legal-ru";
import { legalExtra } from "./legal-extra";
import { locales, type Locale } from "@/lib/languages";
import { reviewPrivacy } from "./review-privacy";
import { apartmentArea, specialOfferSummary, stayHours } from "@/lib/site";
import { HOLD_HOURS } from "@/lib/booking/policy";

// Jedno źródło treści regulaminu i polityki prywatności (popup w formularzu, docs/stage-0/pytania_do_wlasciciela.md).
// WERSJA ROBOCZA DO ZATWIERDZENIA przez Roberta i prawnika (pytanie 50 w docs/stage-0/pytania_do_wlasciciela.md, AUDYT-I-PLAN):
// zasady płatności i anulowania to propozycje domyślne (D012–D014 Open), nie decyzje. Treść dla gościa celowo nie ma banera
// „projekt”; jawne placeholdery zostają tylko tam, gdzie brakuje danych identyfikujących administratora.
// To nie jest porada prawna.
export const LEGAL_VERSION = "draft-2026-12-30.2";

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; draftBanner?: string; sections: LegalSection[] };
export type LegalKind = "terms" | "privacy";
export type LegalLocale = Locale;

export const CONTROLLER_PLACEHOLDER = {
  pl: "[UZUPEŁNIĆ: dane administratora]",
  en: "[TO BE FILLED IN: controller details]",
  ru: "[ТРЕБУЕТСЯ ЗАПОЛНЕНИЕ: данные арендодателя]",
} as const;

const AREA = `${apartmentArea.interiorM2} m² + ${apartmentArea.balconyM2} m²`;

const LEGAL_BASE: Record<LegalLocale, Record<LegalKind, LegalDoc>> = {
  ...legalExtra,
  ru: legalRu,
  pl: {
    terms: {
      title: "Regulamin",
      sections: [
        { heading: "1. Postanowienia ogólne", paragraphs: [
          "Serwis dotyczy krótkoterminowego wynajmu jednego apartamentu w Batumi (Gruzja): ok. " + AREA + " (wnętrze + balkon).",
          `Wynajmujący: ${CONTROLLER_PLACEHOLDER.pl} (imię i nazwisko lub nazwa, adres, dane kontaktowe).`,
        ] },
        { heading: "2. Zapytanie o rezerwację i blokada terminu", paragraphs: [
          "Wysłanie formularza jest zapytaniem o rezerwację, a nie potwierdzoną rezerwacją. Wynajmujący potwierdza dostępność i warunki ręcznie.",
          `Po wysłaniu formularza termin jest tymczasowo blokowany na ${HOLD_HOURS} godzin. Jeśli w tym czasie zapytanie nie zostanie potwierdzone, blokada wygasa.`,
        ] },
        { heading: "3. Ceny i płatności", paragraphs: [
          specialOfferSummary("pl"),
          "Cena pobytu w pozostałych terminach oraz ewentualne opłaty dodatkowe są podawane w potwierdzeniu rezerwacji, przed jej opłaceniem.",
          "Zasady domyślne: po potwierdzeniu rezerwacji wpłacana jest zaliczka w wysokości 30% ceny pobytu w ciągu 3 dni, a pozostała kwota najpóźniej 14 dni przed przyjazdem. Sposób płatności i walutę wynajmujący wskazuje w potwierdzeniu. Płatność online przez stronę nie jest obecnie dostępna.",
        ] },
        { heading: "4. Anulowanie rezerwacji", paragraphs: [
          "Zasady domyślne: anulowanie co najmniej 14 dni przed przyjazdem – zaliczka podlega zwrotowi. W przypadku późniejszego anulowania zaliczka może nie zostać zwrócona. Wynajmujący może uwzględnić okoliczności szczególne indywidualnie.",
          "Rezerwację można anulować, kontaktując się z wynajmującym (dane na stronie Kontakt).",
        ] },
        { heading: "5. Zasady pobytu", paragraphs: [
          "Apartament może zajmować najwyżej 3 dorosłych albo 2 dorosłych i 2 dzieci.",
          `Zameldowanie standardowo od ${stayHours.checkIn}, wymeldowanie do ${stayHours.checkOut} czasu lokalnego w Batumi; godzinę przyjazdu należy uzgodnić z wynajmującym.`,
          "Gość zobowiązuje się korzystać z apartamentu zgodnie z jego przeznaczeniem, dbać o wyposażenie i uwzględniać zasady budynku oraz sąsiadów. Zasady dotyczące zwierząt, kaucji i dodatkowego wyposażenia (np. łóżeczko) są potwierdzane indywidualnie przed przyjazdem.",
        ] },
        { heading: "6. Odpowiedzialność i prawo właściwe", paragraphs: [
          "Wynajmujący odpowiada za należyte wykonanie usługi najmu w zakresie przewidzianym przepisami. Gość odpowiada za szkody wyrządzone w apartamencie z jego winy.",
          "Do umowy najmu stosuje się w zakresie dopuszczalnym prawo państwa, w którym świadczona jest usługa (Gruzja). Postanowienie to nie pozbawia konsumentów z Unii Europejskiej ochrony wynikającej z bezwzględnie obowiązujących przepisów państwa ich zamieszkania.",
          "Spory strony starają się rozwiązać polubownie; w razie potrzeby rozstrzyga właściwy sąd zgodnie z obowiązującymi przepisami.",
        ] },
        { heading: "7. Kontakt", paragraphs: ["Dane kontaktowe znajdują się na stronie Kontakt."] },
      ],
    },
    privacy: {
      title: "Polityka prywatności",
      sections: [
        { heading: "1. Administrator danych", paragraphs: [`${CONTROLLER_PLACEHOLDER.pl} (imię i nazwisko lub nazwa, adres, kontakt w sprawach danych osobowych).`] },
        { heading: "2. Jakie dane zbieramy", paragraphs: [
          "W formularzu rezerwacji: imię, nazwisko, adres e-mail, numer telefonu, treść wiadomości, wybrane daty pobytu, liczba gości oraz informacja o zaakceptowaniu regulaminu i polityki prywatności (wraz z wersją i czasem zgody).",
          "W formularzu opinii: ocena, treść, wybrany pseudonim (opcjonalny), język i czas zgłoszenia. Opinie oczekują na moderację; publikujemy ocenę, treść, pseudonim i datę publikacji po akceptacji. Nie podawaj nazwisk ani danych kontaktowych. Dla ochrony przed nadużyciami używamy osobnych liczników z technicznym identyfikatorem zmienianym codziennie, bez zapisu surowego IP w bazie opinii; starsze liczniki usuwamy przy kolejnej próbie wysłania.",
          "Podstawowe dane techniczne żądania (np. adres IP) są wykorzystywane wyłącznie do ograniczania nadużyć formularza, np. zbyt wielu zgłoszeń w krótkim czasie.",
        ] },
        { heading: "3. Cele i podstawy przetwarzania", paragraphs: [
          "Obsługa zapytania o rezerwację i kontakt z gościem (art. 6 ust. 1 lit. b RODO).",
          "Wykonanie obowiązków prawnych, np. rachunkowych (art. 6 ust. 1 lit. c RODO) – jeśli dotyczy.",
          "Przyjmowanie, moderowanie i publikowanie opinii na podstawie potwierdzenia autora w formularzu; wniosek o usunięcie opinii można zgłosić przez dane kontaktowe administratora.",
          "Zabezpieczenie serwisu i dochodzenie roszczeń (art. 6 ust. 1 lit. f RODO).",
        ] },
        { heading: "4. Odbiorcy danych", paragraphs: [
          "Dane są przetwarzane przez dostawców usług technicznych: Supabase (baza danych), Vercel (hosting), Resend (powiadomienia e-mail) oraz Twilio (powiadomienia SMS dla wynajmującego).",
          "Jeżeli dostawcy przetwarzają dane poza Europejskim Obszarem Gospodarczym, odbywa się to z zastosowaniem zabezpieczeń przewidzianych w RODO, takich jak standardowe klauzule umowne.",
        ] },
        { heading: "5. Okres przechowywania", paragraphs: ["Dane rezerwacji przechowujemy przez okres niezbędny do obsługi rezerwacji, rozliczeń i ewentualnego dochodzenia lub obrony roszczeń, a następnie usuwamy je lub anonimizujemy."] },
        { heading: "6. Prawa osoby, której dane dotyczą", paragraphs: [
          "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu, a także prawo wniesienia skargi do organu nadzorczego.",
          "Aby skorzystać z tych praw, skontaktuj się z administratorem (dane w pkt 1).",
        ] },
        { heading: "7. Pliki cookies i analityka", paragraphs: ["Serwis nie używa analityki ani cookies reklamowych. Osadzone treści zewnętrzne (np. mapa Google) mogą ustawiać własne pliki cookies zgodnie z zasadami ich dostawców."] },
      ],
    },
  },
  en: {
    terms: {
      title: "Terms and conditions",
      sections: [
        { heading: "1. General", paragraphs: [
          "This website concerns the short-term rental of a single apartment in Batumi (Georgia): about " + AREA + " (interior + balcony).",
          `Host: ${CONTROLLER_PLACEHOLDER.en} (name, address, contact details).`,
        ] },
        { heading: "2. Booking request and date hold", paragraphs: [
          "Submitting the form is a booking request, not a confirmed booking. The host confirms availability and conditions manually.",
          `After you submit the form, the dates are provisionally held for ${HOLD_HOURS} hours. If the request is not confirmed within that time, the hold expires.`,
        ] },
        { heading: "3. Prices and payments", paragraphs: [
          specialOfferSummary("en"),
          "The price for other dates and any additional fees are stated in the booking confirmation, before payment.",
          "Default rules: after the booking is confirmed, a deposit of 30% of the stay price is paid within 3 days, and the remainder no later than 14 days before arrival. The host states the payment method and currency in the confirmation. Online payment through the website is not currently available.",
        ] },
        { heading: "4. Cancellation", paragraphs: [
          "Default rules: if you cancel at least 14 days before arrival, the deposit is refunded. For later cancellations the deposit may not be refunded. The host may consider special circumstances individually.",
          "To cancel, contact the host (details on the Contact page).",
        ] },
        { heading: "5. Rules of stay", paragraphs: [
          "The apartment may be occupied by at most 3 adults, or 2 adults and 2 children.",
          `Check-in is normally from ${stayHours.checkIn} and check-out by ${stayHours.checkOut} local time in Batumi; please agree your arrival time with the host.`,
          "Guests agree to use the apartment as intended, take care of its equipment and respect the building rules and neighbours. Rules on pets, a security deposit and extra equipment (e.g. a travel cot) are confirmed individually before arrival.",
        ] },
        { heading: "6. Liability and governing law", paragraphs: [
          "The host is responsible for the proper performance of the rental service to the extent provided by law. The guest is responsible for damage to the apartment caused by their fault.",
          "To the extent permitted, the rental agreement is governed by the law of the country where the service is provided (Georgia). This does not deprive consumers in the European Union of the protection given by mandatory provisions of the law of their country of residence.",
          "The parties will try to resolve disputes amicably; if necessary, the competent court decides in accordance with applicable law.",
        ] },
        { heading: "7. Contact", paragraphs: ["Contact details are on the Contact page."] },
      ],
    },
    privacy: {
      title: "Privacy policy",
      sections: [
        { heading: "1. Data controller", paragraphs: [`${CONTROLLER_PLACEHOLDER.en} (name, address, contact for personal data matters).`] },
        { heading: "2. Data we collect", paragraphs: [
          "In the booking form: first name, last name, e-mail address, phone number, message, selected stay dates, number of guests, and your acceptance of the terms and privacy policy (with the version and time of consent).",
          "The review form collects a rating, text, chosen nickname (optional), language and submission time. Reviews await moderation; the rating, text, nickname and publication date are made public after approval. Do not include surnames or contact details. Separate abuse-prevention counters use a daily changing technical identifier, without storing raw IP addresses in the review database; older counters are deleted on the next submission attempt.",
          "Basic technical request data (e.g. IP address) is used only to limit abuse of the form, such as too many submissions in a short time.",
        ] },
        { heading: "3. Purposes and legal bases", paragraphs: [
          "Handling the booking request and contacting the guest (Art. 6(1)(b) GDPR).",
          "Meeting legal obligations, e.g. accounting (Art. 6(1)(c) GDPR) – where applicable.",
          "Receiving, moderating and publishing reviews based on the author’s acknowledgement in the form; a request to remove a review can be made through the controller’s contact details.",
          "Securing the website and establishing or defending claims (Art. 6(1)(f) GDPR).",
        ] },
        { heading: "4. Recipients", paragraphs: [
          "Data is processed by technical service providers: Supabase (database), Vercel (hosting), Resend (e-mail notifications) and Twilio (SMS notifications to the host).",
          "Where providers process data outside the European Economic Area, this is done with the safeguards provided for in the GDPR, such as standard contractual clauses.",
        ] },
        { heading: "5. Retention", paragraphs: ["We keep booking data for as long as necessary to handle the booking, for accounting and to establish or defend claims, and then delete or anonymise it."] },
        { heading: "6. Your rights", paragraphs: [
          "You have the right of access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a supervisory authority.",
          "To exercise these rights, contact the controller (details in section 1).",
        ] },
        { heading: "7. Cookies and analytics", paragraphs: ["The website uses no analytics or advertising cookies. Embedded third-party content (e.g. a Google map) may set its own cookies under its provider's rules."] },
      ],
    },
  },
};

// Tylko polityka prywatności: dane wynajmującego w regulaminie wymagają odrębnej akceptacji.
export const LEGAL = Object.fromEntries(locales.map(locale => {
  const base = LEGAL_BASE[locale];
  const copy = reviewPrivacy[locale];
  return [locale, {
    ...base,
    privacy: {...base.privacy, sections: base.privacy.sections.map((section, index) =>
      index === 0 ? {...section, paragraphs: [copy.controller]} :
      index === 4 ? {...section, paragraphs: [...section.paragraphs, copy.retention]} : section)},
  }];
})) as Record<LegalLocale, Record<LegalKind, LegalDoc>>;
