import { extraText } from "@/lib/extra-translations";
import { languageInfo, isExtraLocale } from "@/lib/languages";
import type { Locale as PublicLocale } from "@/lib/languages";
export const TBC = "[DO POTWIERDZENIA]";

// D132: jednorazowa oferta potwierdzona przez właściciela 29.12.2026.
export const specialOffer = {
  nightlyUsd: 50,
  minimumNights: 2,
  from: "2026-12-29",
  checkOutBy: "2027-04-25",
} as const;

export function specialOfferDeadline(locale: PublicLocale): string {
  return new Intl.DateTimeFormat(languageInfo[locale].intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(specialOffer.checkOutBy));
}

export function specialOfferSummary(locale: PublicLocale): string {
  const { nightlyUsd, minimumNights } = specialOffer;
  const deadline = specialOfferDeadline(locale);
  if (isExtraLocale(locale)) return `${nightlyUsd} USD · ${extraText(locale,"perNight","")} · ${extraText(locale,"until","")} ${deadline} · ${extraText(locale,"min","")}`;
  if (locale === "ru") return `${nightlyUsd} USD за ночь за весь апартамент, при выезде не позднее ${deadline}. Минимум: ${minimumNights} ночи.`;
  return locale !== "pl"
    ? `${nightlyUsd} USD per night for the entire apartment, for stays ending by ${deadline}. Minimum stay: ${minimumNights} nights.`
    : `${nightlyUsd} USD za dobę za cały apartament, przy pobycie z wyjazdem najpóźniej ${deadline}. Minimum ${minimumNights} noclegi.`;
}

export const siteConfig = {
  name: "Sunrise Apartment Batumi",
  locale: "pl",
} as const;

// Przybliżone powierzchnie do publikacji, potwierdzone przez właściciela.
export const apartmentArea = { interiorM2: 41, balconyM2: 6 } as const;

// Oficjalny kod osadzenia Google Maps (udostępnienie miejsca, 29.12.2026).
// Pinezka oznacza hotel, nie zweryfikowany punkt drzwi wejściowych. Brak zdjęć Street View przy obiekcie według Google w dniu weryfikacji.
// Po zweryfikowaniu rzeczywistej panoramy można wstawić oficjalny adres osadzenia (https://www.google.com/maps/embed?pb=...).
export const neighbourhoodMap: { placeUrl: string; externalUrl: string; panoramaUrl: string | null; hotel: string; address: string } = {
  placeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2982.610026700018!2d41.592065399999996!3d41.6209439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x45eba165001ce225%3A0xceac14bdc23d591c!2sLa%20Quinta%20by%20Wyndham%20Batumi!5e0!3m2!1spl!2spl!4v1798581583754!5m2!1spl!2spl",
  externalUrl: "https://maps.google.com/?cid=14892300873047562524",
  panoramaUrl: null,
  hotel: "La Quinta by Wyndham Batumi",
  address: "Adlia 1, Batumi",
};

export const stayHours = { checkIn: "14:00", checkOut: "11:00" } as const;

const arrivalNote = `Standardowo zameldowanie od ${stayHours.checkIn}, a wymeldowanie do ${stayHours.checkOut} czasu lokalnego w Batumi. Gospodarz ustala godzinę zameldowania z gośćmi na podstawie planowanego przyjazdu i potwierdza ją w recepcji.`;

// Kontakt publiczny. Instagram: pusty = link się nie renderuje [DO POTWIERDZENIA – adres poda Robert].
export const contact = {
  email: "sunriseapartmentbatumi@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61596773883466",
  instagram: "",
  whatsappDigits: "48531321921",
  whatsappDisplay: "+48 531 321 921",
} as const;

// Treści strony (źródło: szkic redakcyjny 29.11.2026; oferta D132). Bez obietnic dostępności kalendarza.
export const content = {
  arrivalNote,
  hero: {
    title: "Odkryj Gruzję. Poczuj Batumi. Zamieszkaj w Sunrise Apartment.",
    text: `Sunrise Apartment Batumi to prywatny apartament na 13. piętrze budynku La Quinta by Wyndham Batumi, w dzielnicy Nowego Bulwaru. Apartament ma około ${apartmentArea.interiorM2} m² powierzchni wewnętrznej oraz balkon o powierzchni około ${apartmentArea.balconyM2} m² z widokiem na góry Kaukazu.`,
    text2:
      "Duże łóżko, wyposażony aneks kuchenny, Wi-Fi i klimatyzacja z funkcją ogrzewania pozwalają wygodnie urządzić się również na dłużej. Zapraszamy do 3 dorosłych albo 2 dorosłych z 2 dzieci.",
    cta: "Zapytaj o termin",
    facts: [
      { label: "Powierzchnia", value: `ok. ${apartmentArea.interiorM2} m² + balkon ok. ${apartmentArea.balconyM2} m²` },
      { label: "Piętro", value: "13." },
      { label: "Goście", value: "3 dorosłych lub 2 + 2 dzieci" },
      { label: "Widok", value: "Góry Kaukazu" },
    ],
  },
  space: {
    title: "Przestrzeń do odpoczynku",
    paragraphs: [
      `Około ${apartmentArea.interiorM2} m² powierzchni wewnętrznej uzupełnia balkon o powierzchni około ${apartmentArea.balconyM2} m². Część sypialnianą z łóżkiem 200 × 220 cm można oddzielić od części dziennej ruchomą ścianką z pionowych lameli. Rozkładana kanapa pomieści jednego dorosłego lub maksymalnie dwoje dzieci.`,
      "Z balkonu widać góry Kaukazu, przy sprzyjającej widoczności także ich ośnieżone szczyty. Widok obejmuje również rozwijającą się zabudowę Batumi; w otoczeniu prowadzone są prace budowlane.",
      "Morze i plaża około 200 m w linii prostej od budynku.",
    ],
  },
  equipment: {
    title: "Wyposażenie",
    items: [
      "Wi-Fi, Smart TV 46\" i klimatyzacja z funkcją chłodzenia oraz ogrzewania.",
      "Lodówka, płyta grzewcza, okap, czajnik, garnki, patelnia, naczynia i sztućce.",
      "Pralka, suszarka do rozwieszania prania, żelazko i deska do prasowania.",
      "Sejf, prysznic z deszczownicą i suszarka do włosów.",
      "Całodobowa ochrona w aparthotelu La Quinta by Wyndham oraz balkon na poranną kawę z widokiem na góry i Batumi (palenie wyłącznie na balkonie).",
    ],
    note: "W aneksie nie ma piekarnika, mikrofalówki ani ekspresu do kawy.",
  },
  included: {
    title: "W cenie pobytu",
    paragraphs: [
      "Wi-Fi, prąd, woda i klimatyzacja są wliczone w cenę, również podczas dłuższych pobytów. Zapewniamy pościel, ręczniki i szlafroki dla liczby osób wskazanej w rezerwacji. Przygotowanie apartamentu i sprzątanie po wyjeździe nie wymagają dodatkowych opłat.",
      "Recepcja i ochrona działają całą dobę. Możesz skorzystać z przechowalni bagażu, np. oczekując na przygotowanie apartamentu.",
      "Dodatkowe sprzątanie z dezynfekcją oraz wymianą pościeli, ręczników i szlafroków można zamówić i opłacić w recepcji. Aktualną cenę potwierdza recepcja.",
    ],
  },
  guestBenefits: {
    title: "Dodatkowe korzyści dla naszych gości",
    items: [
      { title: "−10% w restauracji SABABA", text: "Restauracja znajduje się tuż przy wyjściu z apartamentowca. Skorzystaj ze zniżki podczas pobytu." },
      { title: "Bezpośredni kontakt z prywatnym kierowcą", text: "Po potwierdzeniu i opłaceniu rezerwacji gospodarz udostępni kontakt do zaufanego kierowcy. Ustal bezpośrednio transfer lub wycieczkę po Gruzji." },
      { title: "Pomoc w zaplanowaniu pobytu", text: "Skorzystaj z naszego przewodnika po Batumi, wskazówek dojazdu i rekomendacji gospodarza." },
    ],
    note: "Posiłki, transfery i wycieczki nie są wliczone w cenę najmu; rozliczasz je bezpośrednio z usługodawcą.",
  },
  faq: {
    title: "FAQ – najczęściej zadawane pytania",
    items: [
      { question: "Ile osób może zamieszkać w apartamencie?", answer: "Zapraszamy maksymalnie 3 dorosłych albo 2 dorosłych z 2 dzieci. Do dyspozycji jest duże łóżko i rozkładana kanapa." },
      { question: "Jak daleko jest do plaży?", answer: "Morze i plaża znajdują się około 200 m od budynku w linii prostej. Odległość trasy pieszej może być inna." },
      { question: "Czy mogę zameldować się w nocy?", answer: `Tak, recepcja działa całodobowo. Standardowe zameldowanie jest od ${stayHours.checkIn}, a wymeldowanie do ${stayHours.checkOut} czasu lokalnego. Uzgodnij godzinę przyjazdu z gospodarzem; przy odbiorze karty okaż oryginał paszportu.` },
      { question: "Czy mogę przyjechać ze zwierzęciem?", answer: "Tak, zwierzęta do 10 kg są akceptowane bez dopłaty, zgodnie z zasadami budynku." },
      { question: "Czy dostępny jest parking?", answer: "Parkingi w okolicy są bezpłatne, jednak znalezienie wolnego miejsca może być trudne. Nie gwarantujemy miejsca parkingowego." },
      { question: "Czy pościel, ręczniki i sprzątanie są w cenie?", answer: "Pościel, ręczniki, szlafroki oraz przygotowanie apartamentu i sprzątanie po wyjeździe są wliczone w cenę. Dodatkowe sprzątanie w trakcie pobytu można zamówić odpłatnie w recepcji." },
      { question: "Jak zarezerwować pobyt?", answer: "Wybierz daty w kalendarzu lub „Zapytaj o termin” i wyślij zgłoszenie. Termin jest wstępnie blokowany na 48 godzin. Zachowaj numer zgłoszenia i sprawdzaj status rezerwacji. Gospodarz potwierdza dostępność i warunki; samo zgłoszenie nie jest potwierdzeniem pobytu." },
      { question: "Ile kosztuje pobyt i jak zapłacić?", answer: `${specialOfferSummary("pl")} Cenę pozostałych terminów, ewentualne opłaty i warunki płatności uzgodnisz z gospodarzem. Wysłanie formularza nie pobiera płatności online.` },
      { question: "Czy mogę pracować zdalnie?", answer: "Wi-Fi jest wliczone w cenę pobytu. Jeśli potrzebujesz określonej prędkości łącza, miejsca do pracy lub dokumentu rozliczeniowego dla firmy, skontaktuj się z gospodarzem przed rezerwacją." },
      { question: "Czy są udogodnienia dla małych dzieci?", answer: "Możesz zgłosić potrzebę łóżeczka turystycznego i krzesełka do karmienia podczas rezerwacji. Gospodarz potwierdzi ich dostępność i ewentualną opłatę." },
    ],
  },
  rules: {
    title: "Zasady pobytu",
    sections: [
      {
        title: "Dzieci, zwierzęta i zasady",
        paragraphs: [
          "Łóżeczko turystyczne i krzesełko do karmienia zgłoś podczas rezerwacji. Potwierdzimy dostępność i ewentualną opłatę. Akceptowane są zwierzęta do 10 kg, bez dopłaty, zgodnie z zasadami budynku.",
          "Palenie jest dozwolone wyłącznie na balkonie z popielniczką. W apartamencie i pozostałych częściach obiektu obowiązuje zakaz palenia; obiekt wyposażono w czujniki dymu.",
          "Parkingi w okolicy są bezpłatne, lecz znalezienie miejsca może być trudne. Nie gwarantujemy miejsca parkingowego.",
        ],
      },
      {
        title: "Przyjazd i wyjazd",
        paragraphs: [
          arrivalNote,
          "Kartę odbierzesz w całodobowej recepcji po okazaniu oryginału paszportu, również po nocnym przylocie. Przy zmianie gości tego samego dnia może być potrzebne oczekiwanie na sprzątanie. W tym czasie można skorzystać z przechowalni bagażu i lobby baru.",
          "Jeśli kolejni goście nie przyjeżdżają tego samego ani następnego dnia, możesz uzgodnić inną godzinę wymeldowania z gospodarzem. Kartę zwracasz w recepcji.",
        ],
      },
    ],
  },
  directions: {
    title: "Jak dotrzeć",
    sections: [
      {
        title: "Przez Kutaisi",
        paragraphs: [
          "Przy planowaniu podróży warto porównać połączenia do Kutaisi. Gospodarz korzysta między innymi z eSky; końcową cenę z bagażem i warunkami biletu warto porównać również u przewoźnika.",
          "Po potwierdzonej i opłaconej rezerwacji gospodarz przekazuje prywatny kontakt do sprawdzonego kierowcy. Odbiór należy wcześniej uzgodnić, podając numer lotu i godzinę przylotu. Kierowca śledzi opóźnienia, odbiera także nocą i zawozi pod recepcję. Przejazd zajmuje orientacyjnie około 2 godzin, zależnie od warunków.",
          `Orientacyjnie, do potwierdzenia: cena przejazdu to 150 GEL dla maksymalnie 4 pasażerów; cenę i dostępność należy potwierdzić. Kierowca mówi po gruzińsku, rosyjsku i angielsku; w innych językach pomaga tłumacz w telefonie.`,
        ],
      },
      {
        title: "Przez Stambuł do Batumi",
        paragraphs: [
          "Alternatywą jest połączenie do Batumi z przesiadką w Stambule.",
          "Zaplanuj dłuższy postój lub dodatkowy nocleg, a podróż do Gruzji może przynieść również niezapomniane wrażenia z historycznego Konstantynopola. Spacer nad Bosforem, zabytkowe meczety, barwne bazary i turecka kuchnia to doskonały początek wakacji. Na zwiedzanie przeznacz odpowiednio dużo czasu, uwzględniając dojazd na lotnisko i formalności.",
          "Na dojazd z lotniska Batumi z bagażem gospodarz poleca aplikację Bolt. Cenę kursu sprawdzisz przed zamówieniem.",
        ],
      },
    ],
  },
  area: {
    title: "Okolica",
    paragraphs: [
      "Z Sunrise Apartment zacznij odkrywanie Batumi od Nowego Bulwaru. Wybierz się na spacer nad Morzem Czarnym, zatrzymaj na kawę lub odkryj smak gruzińskiej kuchni w okolicznych restauracjach.",
      "Jeśli wolisz własne gotowanie, w sąsiedztwie znajdziesz sklepy spożywcze, w tym SPAR, oraz owoce i warzywa – możesz przygotować posiłek w aneksie, także gruzińskie chinkali. Według gospodarza w okolicy działają również pizzeria, sushi, winiarnia, drogeria i punkty usługowe.",
    ],
  },
  guide: {
    title: "Atrakcje – przewodnik po Batumi",
    intro: "Od historycznej starówki i rejsu po Morzu Czarnym po zielone wzgórza Adżarii. Wybierz miejsca, które chcesz odwiedzić podczas pobytu.",
    items: [
      {
        id: "starowka",
        title: "Starówka Batumi",
        text: "Zacznij od placu Europy z pomnikiem Medei ze złotym runem, obejrzyj zegar astronomiczny i zajrzyj na Piazza. Między historycznymi fasadami znajdziesz kawiarnie, restauracje i urokliwe uliczki. Spacer zakończ nad Morzem Czarnym.",
        image: "starowka.webp",
        alt: "Ilustracja AI placu Europy, pomnika Medei i zabytkowej architektury",
        source: "https://visitbatumi.com/en/old-batumi",
        sourceLabel: "Poznaj starówkę",
      },
      {
        id: "rejs",
        title: "Port jachtowy i rejs",
        text: "Zobacz Batumi z zupełnie innej perspektywy: od strony morza. Klub jachtowy znajduje się w pobliżu Wieży Alfabetu i rzeźby Ali i Nino. Rejs o zachodzie słońca może być pięknym zwieńczeniem dnia. Trasę, cenę i dostępność uzgodnij z organizatorem; wypłynięcie zależy od pogody.",
        image: "rejs.webp",
        alt: "Ilustracja AI jachtu na Morzu Czarnym na tle panoramy Batumi",
        source: "https://visitbatumi.com/en/yachting-436",
        sourceLabel: "Informacje o rejsach",
      },
      {
        id: "delfinarium",
        title: "Delfinarium",
        text: "Jeśli lubisz pokazy delfinów, odwiedź delfinarium przy Rustaveli 51. To propozycja na wspólny czas z rodziną. Przed wizytą sprawdź harmonogram i aktualne ceny biletów — organizator zaleca wcześniejszy zakup.",
        image: "delfinarium.webp",
        alt: "Ilustracja AI delfinów wyskakujących nad basenem",
        source: "https://dolphinarium.ge/en/faq/",
        sourceLabel: "Harmonogram i bilety",
      },
      {
        id: "bazar-hopa",
        title: "Bazar Hopa",
        text: "Poczuj atmosferę lokalnego targowiska i poszukaj pamiątek. Na stoiskach znajdziesz m.in. ubrania, obuwie, tekstylia i artykuły do domu. Gospodarz poleca magnesy i drobne upominki. Porównaj kilka stoisk; bazar znajduje się w Batumi, a nie w tureckim mieście Hopa.",
        image: "bazar-hopa.webp",
        alt: "Ilustracja AI kolorowych stoisk z odzieżą, tekstyliami i pamiątkami",
        source: "https://www.madloba.info/en/batumi/markets/rynok-khopa/",
        sourceLabel: "Informacje o bazarze",
      },
      {
        id: "ogrod-botaniczny",
        title: "Ogród Botaniczny",
        text: "Odkryj zielone oblicze Batumi na malowniczym Zielonym Przylądku (Mtsvane Kontskhi). Subtropikalna roślinność, kręte alejki i widoki na Morze Czarne sprzyjają spokojnemu spacerowi. Warto zaplanować kilka godzin i sprawdzić aktualne godziny otwarcia oraz bilety.",
        image: "ogrod-botaniczny.webp",
        alt: "Ilustracja AI zielonych alejek ogrodu botanicznego nad Morzem Czarnym",
        source: "https://visitbatumi.com/en/Botanical-gardens/batumi-botanical-garden",
        sourceLabel: "Informacje o ogrodzie",
      },
      {
        id: "wycieczki",
        title: "Wycieczki z kierowcą",
        text: "Wyrusz poza miasto i poznaj górską Adżarię. Przykładowy kierunek to wodospad Makhuntseti i pobliski kamienny most królowej Tamary. Zapytaj gospodarza o możliwość zorganizowania wycieczki ze sprawdzonym kierowcą. Trasę, czas, cenę i dostępność uzgodnij indywidualnie przed wyjazdem.",
        image: "wycieczki.webp",
        alt: "Ilustracja AI górskiej drogi w Adżarii i turystów podczas wycieczki",
        source: "https://visitbatumi.com/en/301632-waterfalls/makhuntseti-waterfall",
        sourceLabel: "Poznaj Makhuntseti",
      },
    ],
    more: "Przed wyjazdem sprawdź aktualne godziny, bilety i warunki u organizatorów.",
  },
  tour: {
    title: "Spacer 3D po apartamencie",
    text: "Wirtualny spacer po apartamencie jest w przygotowaniu. Pojawi się w tym miejscu.",
  },
  gallery: {
    title: "Galeria zdjęć",
  },
  cta: {
    title: "Zapytaj o termin",
    text: "Wysłanie zgłoszenia nie oznacza potwierdzonej rezerwacji. Gospodarz potwierdzi warunki i dostępność.",
  },
} as const;
