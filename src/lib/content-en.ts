import type { Content } from "@/lib/i18n";
import { apartmentArea, stayHours, specialOfferSummary } from "@/lib/site";

const arrivalNote = `Standard check-in is from ${stayHours.checkIn} and check-out is by ${stayHours.checkOut}, Batumi local time. The host agrees a check-in time with you based on your planned arrival and confirms it with reception.`;

// Angielska wersja treści – wierne tłumaczenie site.ts. Nie dodawaj tu twierdzeń, których nie ma w wersji polskiej.
export const contentEn: Content = {
  arrivalNote,
  hero: {
    title: "Discover Georgia. Feel Batumi. Stay at Sunrise Apartment.",
    text: `Sunrise Apartment Batumi is a private apartment on the 13th floor of the La Quinta by Wyndham Batumi building, in the New Boulevard district. It has about ${apartmentArea.interiorM2} m² of living space and a balcony of about ${apartmentArea.balconyM2} m² with views of the Caucasus mountains.`,
    text2:
      "A large bed, an equipped kitchenette, Wi-Fi and air conditioning with a heating function make it easy to settle in, even for a longer stay. We welcome up to 3 adults, or 2 adults with 2 children.",
    cta: "Ask about availability",
    facts: [
      { label: "Area", value: `Approx. ${apartmentArea.interiorM2} m² + balcony approx. ${apartmentArea.balconyM2} m²` },
      { label: "Floor", value: "13th" },
      { label: "Guests", value: "3 adults or 2 + 2 children" },
      { label: "View", value: "Caucasus mountains" },
    ],
  },
  space: {
    title: "Space to relax",
    paragraphs: [
      `The apartment has about ${apartmentArea.interiorM2} m² of interior space and a balcony of about ${apartmentArea.balconyM2} m². The sleeping area with a 200 × 220 cm bed can be separated from the living area by a movable partition of vertical wooden slats. The sofa bed sleeps one adult or up to two children.`,
      "From the balcony you can see the Caucasus mountains and, when visibility is good, their snow-capped peaks. The view also takes in the developing Batumi skyline; there is construction work in the surrounding area.",
      "The sea and beach are approximately 200 m from the building in a straight line.",
    ],
  },
  equipment: {
    title: "Equipment",
    items: [
      "Wi-Fi, 46\" Smart TV and air conditioning with cooling and heating.",
      "Fridge, hob, extractor hood, kettle, pots, frying pan, dishes and cutlery.",
      "Washing machine, clothes drying rack, iron and ironing board.",
      "Safe, rain shower and hair dryer.",
      "24/7 security in the La Quinta by Wyndham aparthotel, and a balcony for your morning coffee with views of the mountains and Batumi (smoking on the balcony only).",
    ],
    note: "The kitchenette has no oven, microwave or coffee machine.",
  },
  included: {
    title: "Included in the price",
    paragraphs: [
      "Wi-Fi, electricity, water and air conditioning are included in the price, also for longer stays. We provide bed linen, towels and bathrobes for the number of guests stated in the booking. Preparing the apartment and cleaning after departure involve no extra charges.",
      "Reception and security operate around the clock. Luggage storage is available, for example while waiting for the apartment to be prepared.",
      "Additional cleaning with disinfection and a change of bed linen, towels and bathrobes can be ordered and paid for at the reception. The current price is confirmed by the reception.",
    ],
  },
  guestBenefits: {
    title: "Extra benefits for our guests",
    items: [
      { title: "10% off at SABABA restaurant", text: "The restaurant is right by the exit from the apartment building. Enjoy your discount during your stay." },
      { title: "Direct contact with a private driver", text: "After your booking is confirmed and paid, the host will share the contact details of a trusted driver. Arrange a transfer or a trip around Georgia directly." },
      { title: "Help planning your stay", text: "Make the most of our Batumi guide, travel tips and the host’s recommendations." },
    ],
    note: "Meals, transfers and excursions are not included in the rental price; pay the service provider directly.",
  },
  faq: {
    title: "FAQ – frequently asked questions",
    items: [
      { question: "How many people can stay in the apartment?", answer: "We welcome up to 3 adults, or 2 adults with 2 children. A large bed and a sofa bed are available." },
      { question: "How far is the beach?", answer: "The sea and beach are approximately 200 m from the building in a straight line. The walking distance may differ." },
      { question: "Can I check in at night?", answer: `Yes, reception is open 24 hours a day. Standard check-in is from ${stayHours.checkIn} and check-out is by ${stayHours.checkOut} local time. Agree your arrival time with the host and present your original passport when collecting your key card.` },
      { question: "Can I bring a pet?", answer: "Yes, pets up to 10 kg are accepted at no extra charge, in line with the building's rules." },
      { question: "Is parking available?", answer: "Parking in the area is free, but finding an available space may be difficult. We do not guarantee a parking space." },
      { question: "Are bed linen, towels and cleaning included?", answer: "Bed linen, towels, bathrobes, apartment preparation and cleaning after departure are included in the price. Additional cleaning during the stay can be ordered at reception for a fee." },
      { question: "How do I book a stay?", answer: "Choose dates in the calendar or select “Ask about availability” and send your request. The dates are provisionally held for 48 hours. Keep your reference number and check the booking status. The host confirms availability and terms; a request is not a confirmed booking." },
      { question: "How much does a stay cost and how do I pay?", answer: `${specialOfferSummary("en")} Agree the price for other dates, any fees and payment arrangements with the host. Sending the form does not collect an online payment.` },
      { question: "Can I work remotely?", answer: "Wi-Fi is included in your stay. If you need a specific connection speed, workspace or billing document for your company, contact the host before booking." },
      { question: "Are there facilities for small children?", answer: "You can request a travel cot and high chair when booking. The host will confirm availability and any fee." },
    ],
  },
  rules: {
    title: "House rules",
    sections: [
      {
        title: "Children, pets and rules",
        paragraphs: [
          "Please request a travel cot and a high chair when booking. We will confirm availability and any fee. Pets up to 10 kg are accepted at no extra charge, in line with the building's rules.",
          "Smoking is allowed only on the balcony, where an ashtray is provided. Smoking is prohibited in the apartment and in the other parts of the building; the building is equipped with smoke detectors.",
          "Parking in the area is free, but finding a space can be difficult. We do not guarantee a parking space.",
        ],
      },
      {
        title: "Arrival and departure",
        paragraphs: [
          arrivalNote,
          "You collect your key card at the 24-hour reception on presentation of your original passport, also after a late-night arrival. When guests change on the same day, you may have to wait for cleaning to be finished. In the meantime you can use the luggage storage and the lobby bar.",
          "If there are no new arrivals that day or the next, you can arrange a different check-out time with the host. Return your key card at reception.",
        ],
      },
    ],
  },
  directions: {
    title: "Getting here",
    sections: [
      {
        title: "Via Kutaisi",
        paragraphs: [
          "When planning your trip, it is worth comparing flights to Kutaisi. The host uses eSky, among others; it is also worth comparing the final price, including luggage and ticket conditions, with the airline.",
          "After a confirmed and paid booking, the host shares the private contact of a trusted driver. Please arrange the pick-up in advance, giving your flight number and arrival time. The driver tracks delays, also picks up at night and takes you to the reception. The ride takes roughly 2 hours, depending on conditions.",
          "Indicative, to be confirmed: the price of the ride is 150 GEL for up to 4 passengers; the price and availability must be confirmed. The driver speaks Georgian, Russian and English; in other languages a phone translator helps.",
        ],
      },
      {
        title: "Via Istanbul to Batumi",
        paragraphs: [
          "An alternative is a connection to Batumi with a stopover in Istanbul.",
          "Plan a longer stopover or an extra night and your journey to Georgia can also bring unforgettable experiences in historic Constantinople. A walk along the Bosphorus, historic mosques, colourful bazaars and Turkish cuisine make a wonderful start to your holiday. Allow enough time for sightseeing, airport transfers and formalities.",
          "For the ride from Batumi airport with luggage, the host recommends the Bolt app. You can check the price of the ride before ordering.",
        ],
      },
    ],
  },
  area: {
    title: "The neighbourhood",
    paragraphs: [
      "Start exploring Batumi from the New Boulevard, right by Sunrise Apartment. Take a walk along the Black Sea, pause for a coffee or discover the flavours of Georgian cuisine in nearby restaurants.",
      "If you prefer cooking for yourself, there are grocery shops, including SPAR, as well as fruit and vegetables nearby. You can prepare a meal in the kitchenette, including Georgian khinkali. According to the host, the area also has a pizzeria, sushi, a wine bar, a drugstore and service points.",
    ],
  },
  guide: {
    title: "Attractions – guide to Batumi",
    intro: "From the historic old town and a Black Sea cruise to the green hills of Adjara. Choose the places you would like to explore during your stay.",
    items: [
      {
        id: "starowka",
        title: "Old Batumi",
        text: "Start at Europe Square with the statue of Medea holding the Golden Fleece, see the astronomical clock and stop at Piazza. Discover cafés, restaurants and charming streets between historic façades, then finish the walk by the Black Sea.",
        image: "starowka.webp",
        alt: "AI illustration of Europe Square, the Medea monument and historic architecture",
        source: "https://visitbatumi.com/en/old-batumi",
        sourceLabel: "Explore Old Batumi",
      },
      {
        id: "rejs",
        title: "Yacht port and a cruise",
        text: "Discover Batumi from a different perspective: the sea. The yacht club is near the Alphabet Tower and the Ali and Nino sculpture. A sunset cruise can be a beautiful way to end the day. Agree the route, price and availability with the operator; departures depend on the weather.",
        image: "rejs.webp",
        alt: "AI illustration of a yacht on the Black Sea against the Batumi skyline",
        source: "https://visitbatumi.com/en/yachting-436",
        sourceLabel: "Cruise information",
      },
      {
        id: "delfinarium",
        title: "Dolphinarium",
        text: "If you enjoy dolphin shows, visit the dolphinarium at 51 Rustaveli. It is an option for spending time together as a family. Check the current schedule and ticket prices before visiting; the organiser recommends buying tickets in advance.",
        image: "delfinarium.webp",
        alt: "AI illustration of dolphins leaping above a pool",
        source: "https://dolphinarium.ge/en/faq/",
        sourceLabel: "Schedule and tickets",
      },
      {
        id: "bazar-hopa",
        title: "Hopa Bazaar",
        text: "Experience the atmosphere of a local market and look for souvenirs. Stalls sell clothing, footwear, textiles and household goods, among other items. The host recommends fridge magnets and small gifts. Compare a few stalls; this bazaar is in Batumi, not the Turkish town of Hopa.",
        image: "bazar-hopa.webp",
        alt: "AI illustration of colourful market stalls with clothing, textiles and souvenirs",
        source: "https://www.madloba.info/en/batumi/markets/rynok-khopa/",
        sourceLabel: "Market information",
      },
      {
        id: "ogrod-botaniczny",
        title: "Botanical Garden",
        text: "Discover Batumi's green side at the scenic Green Cape (Mtsvane Kontskhi). Subtropical plants, winding paths and Black Sea views make for a peaceful walk. Set aside a few hours and check the current opening times and tickets.",
        image: "ogrod-botaniczny.webp",
        alt: "AI illustration of green botanical garden paths overlooking the Black Sea",
        source: "https://visitbatumi.com/en/Botanical-gardens/batumi-botanical-garden",
        sourceLabel: "Garden information",
      },
      {
        id: "wycieczki",
        title: "Trips with a driver",
        text: "Head beyond the city to discover mountainous Adjara. One suggested destination is Makhuntseti Waterfall and the nearby stone arch bridge of Queen Tamar. Ask the host whether a trip with a trusted driver can be arranged. Agree the route, duration, price and availability individually before travelling.",
        image: "wycieczki.webp",
        alt: "AI illustration of a mountain road in Adjara and travellers on an excursion",
        source: "https://visitbatumi.com/en/301632-waterfalls/makhuntseti-waterfall",
        sourceLabel: "Explore Makhuntseti",
      },
    ],
    more: "Before you go, check current opening times, tickets and conditions with the organisers.",
  },
  tour: {
    title: "3D walkthrough of the apartment",
    text: "A virtual walkthrough of the apartment is in preparation. It will appear here.",
  },
  gallery: {
    title: "Photo gallery",
  },
  cta: {
    title: "Ask about availability",
    text: "Sending a request is not a confirmed booking. The host will confirm the terms and availability.",
  },
};
