// Angielskie opisy do manifestu galerii (gallery.ts). Klucz = nazwa pliku / id pokoju; opis ma odpowiadać wersji polskiej.
export const photoAltEn: Record<string, string> = {
  "lazienka-suszarka.jpg": "Bathroom with a washbasin, an illuminated mirror and a wall-mounted hair dryer",
  "balkon-1.jpg": "Snowy mountains behind Batumi buildings and cranes — balcony view, AI edit",
  "balkon-2.jpg": "Mountain and neighbourhood panorama with cranes in the foreground — AI edit",
  "balkon-3.jpg": "Wide balcony view of the neighbourhood, construction sites and mountains — AI edit",
  "balkon-4.jpg": "Mountain range above Batumi buildings — balcony view, AI edit",

  "apartament-widok-ogolny.jpg": "Apartment interior: a sofa and an armchair by a wooden slatted partition, with the bed and a large balcony window in the background",
  "przedpokoj.jpg": "Hallway with a wooden floor, a coat rack and a bench; the bathroom on the left, the bedroom with a window at the far end",
  "sypialnia-okno.jpg": "Bedroom with a large bed, an upholstered headboard and navy curtains by the glazed balcony doors",
  "sypialnia-lozko.jpg": "Large bed with white bedding and an upholstered headboard, a bedside table and a blue slatted partition next to it",
  "sypialnia-lamele.jpg": "Bed with white bedding seen from the entrance side, with a blue movable partition of vertical slats",
  "sypialnia-wezglowie.jpg": "Bed headboard with upholstered panels, two pillows, sockets by the bed and a navy curtain",
  "sypialnia-telewizor.jpg": "Bed with white bedding, a TV on the wall and a blue slatted partition",
  "strefa-dzienna.jpg": "Living area: a blue armchair, a wooden table with a basket, a sofa and a large mirror on the wall",
  "strefa-dzienna-kanapa.jpg": "Sofa bed, a wooden table and a blue armchair by the slatted partition; the bed in the background",
  "aneks-kanapa.jpg": "Kitchenette in white cabinetry, with a table, a blue armchair and a sofa in front of it",
  "aneks-kuchenny.jpg": "White cabinetry with a kitchenette, a sofa, a table with a basket and a blue armchair",
  "aneks-blat.jpg": "Kitchenette: a hob, a sink, a tap, an extractor hood and a kettle on a dark worktop",
  "prysznic.jpg": "Shower with a rain shower head, a concealed mixer, a hand shower and a corner shelf, light-tiled walls",
};

export const roomEn: Record<string, { name: string; description: string }> = {
  przedpokoj: {
    name: "Hallway",
    description: "The entrance to the apartment: a coat rack and a bench. The bathroom door is on one side, with the sleeping area and a window further on.",
  },
  dzienna: {
    name: "Living area",
    description: "A sofa (a sofa bed for one adult or up to two children), an armchair, a table and a large mirror. A movable partition of vertical slats separates it from the bedroom.",
  },
  sypialnia: {
    name: "Bedroom",
    description: "A large 200 × 220 cm bed with an upholstered headboard, a TV and glazed doors to the balcony.",
  },
  aneks: {
    name: "Kitchenette",
    description: "Cabinetry with a hob, an extractor hood, a sink and a kettle. The kitchenette has no oven, microwave or coffee machine.",
  },
  lazienka: {
    name: "Bathroom",
    description: "A shower with a rain shower head, a washbasin and an illuminated mirror. A wall-mounted hair dryer beside the washbasin is available for guests.",
  },
  balkon: {
    name: "Balcony and view",
    description: "A balcony of about 6 m² with views of the Caucasus mountains. AI-edited images enhance and slightly enlarge the mountains; the scale is illustrative. Ongoing construction is visible nearby.",
  },
};

export const heroAltEn: Record<string, string> = {
  "bulwar-z-lotu-ptaka.webp": "Aerial view of the Batumi boulevard: palm-lined avenues, a cycle path, a building with columns and the beach on the Black Sea",
  "zachod-wieza-alfabetu.webp": "Batumi skyscrapers and the Alphabet Tower against a colourful sunset sky",
  "kolumnada-bulwar.webp": "A white colonnade in a seaside park in Batumi seen from above, with the sea in the background",
  "morze-plaza-panorama.webp": "A pebble beach and the Black Sea at sunset, with the Batumi skyline on the horizon",
  "latarnia-diabelski-mlyn-noc.webp": "Batumi's night illumination: a lit lighthouse and a Ferris wheel on the boulevard",
};
