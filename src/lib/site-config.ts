// Central place for every business fact used across the site.
// Replace the [PLACEHOLDER] values with real details before launch.

export const siteConfig = {
  name: "Chulha Village",
  tagline: "A village-themed multi-cuisine family restaurant",
  description:
    "Chulha Village is a rustic, village-themed multi-cuisine restaurant in Thane — mud-textured walls, charpai seating, earthen pots, and lantern-lit courtyards. The perfect gaon-style angan for family dinners, birthdays, and anniversary celebrations.",
  // Placeholder domain — replace with the real production URL before launch.
  url: "https://www.chulhavillage.in",

  // Contact
  phone: "+91 91362 15403",
  phoneHref: "tel:+919136215403",
  whatsapp: "[WHATSAPP NUMBER]",
  whatsappHref: "https://wa.me/91[WHATSAPP NUMBER]",
  email: "[EMAIL ADDRESS]",

  // Location
  address: {
    line1: "Block No 100, Next to Vijay Annex, Bldg. 31/32",
    line2: "Waghbil-Hiranandani Estate Junction, Ghodbunder Rd, Waghbil, Thane West",
    locality: "Thane",
    region: "Maharashtra",
    postalCode: "400615",
    country: "IN",
  },
  mapsShareLink: "[GOOGLE MAPS SHARE LINK]",
  mapsEmbedSrc: "[GOOGLE MAPS EMBED SRC URL]",
  geo: {
    latitude: "[LATITUDE]",
    longitude: "[LONGITUDE]",
  },
  parkingNote:
    "[PARKING NOTE — e.g. Free on-site parking available for guests, valet on weekends]",

  // Hours
  hours: {
    opens: "[OPEN TIME, e.g. 12:00]",
    closes: "00:00",
    days: "All days",
  },
  bestTimeToVisit: "6:30 PM – 9:00 PM",

  // Social
  instagram: "[INSTAGRAM HANDLE]",
  instagramUrl: "https://www.instagram.com/[INSTAGRAM HANDLE]",
  facebookUrl: "[FACEBOOK URL]",

  // Reviews (leave empty until the embed / API key is wired up)
  googlePlaceId: "[GOOGLE PLACE ID]",

  // Ops
  priceRange: "₹₹",
  cuisines: [
    "North Indian",
    "Maharashtrian",
    "Chinese",
    "Biryani",
    "Desserts",
  ],
  menuPdfHref: "/menu/chulha-village-menu.pdf",
} as const;

export type SiteConfig = typeof siteConfig;
