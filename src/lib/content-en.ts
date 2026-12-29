import type { Content } from "@/lib/i18n";
import { apartmentArea, stayHours } from "@/lib/site";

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
      "Additional cleaning with disinfection and a change of bed linen, towels and bathrobes can be ordered and paid for at the reception. The current price is confirmed by the reception.",
    ],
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
      { question: "How do I book a stay?", answer: "Select “Ask about availability” and send your request. The host will confirm availability and the terms of your stay. Sending the form is not a confirmed booking." },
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
    title: "What to do – recommendations, not only for guests",
    intro: "Suggestions from the host and from publicly available sources. Before you go, check current opening hours, prices and conditions with the organisers.",
    items: [
      {
        title: "Old Batumi",
        text: "Start exploring the city at Europe Square with the monument to Medea holding the Golden Fleece. See the astronomical clock and walk on to Piazza, a square inspired by Italian architecture. Stop for a coffee, peek into the side streets and finish your walk by the sea. The order is a suggestion, not a measured route.",
        source: "https://visitbatumi.com/en/old-batumi",
      },
      {
        title: "Yacht port and a cruise",
        text: "See the Batumi skyline from the sea. There is a yacht club near the Alphabet Tower and the Ali and Nino sculpture. A cruise can be combined with a walk along the seaside part of the city. Agree the route, duration and price with the organiser; departure depends on the weather and sea conditions.",
        source: "https://visitbatumi.com/en/yachting-436",
      },
      {
        title: "Dolphinarium",
        text: "For those interested in a dolphin show, a suggestion is the dolphinarium at 51 Rustaveli. Before your visit, check the current schedule and tickets; the organiser recommends buying in advance.",
        source: "https://dolphinarium.ge/en/home/?lang=en",
      },
      {
        title: "Hopa Bazaar",
        text: "Hopa Bazaar in Batumi is a suggestion for those who like markets and bargain hunting. The stalls offer clothes, footwear, textiles, household goods and souvenirs. The host recommends fridge magnets and small gifts. Compare a few stalls and choose something for yourself. This is not a trip to the Turkish town of Hopa.",
        source: "https://bizzz.media/en/places/veshchevoj-rynok-hopa/",
      },
    ],
    more: "We will soon add more recommendations, including trips with a driver and a trip to Turkey.",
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
