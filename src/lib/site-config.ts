// Central place for every business fact used across the site.
// Replace the [PLACEHOLDER] values with real details before launch.

const address = {
  line1: "Block No 100, Next to Vijay Annex, Bldg. 31/32",
  line2: "Waghbil-Hiranandani Estate Junction, Ghodbunder Rd, Waghbil, Thane West",
  locality: "Thane",
  region: "Maharashtra",
  postalCode: "400615",
  country: "IN",
} as const;

// Google's documented query-string Maps URLs — no API key or place ID
// needed, built straight from the address above.
const fullAddress = `Chulha Village, ${address.line1}, ${address.line2}, ${address.locality}, ${address.region} ${address.postalCode}`;
const mapsQuery = encodeURIComponent(fullAddress);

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
  address,
  mapsShareLink: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  mapsEmbedSrc: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  geo: {
    latitude: "[LATITUDE]",
    longitude: "[LONGITUDE]",
  },
  parkingNote:
    "[PARKING NOTE — e.g. Free on-site parking available for guests, valet on weekends]",

  // Hours
  hours: {
    opens: "12:00 PM",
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
  // Google Search results page for the business — not embeddable (Google
  // blocks framing it), used as an outbound "see all reviews" link.
  googleReviewsSearchUrl:
    "https://www.google.com/search?sca_esv=6200a6f684f90d8a&sxsrf=APpeQntVN8_9MfxJNBcUKwtMzP8sa_NYxA:1785826048847&q=chulha+village&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_7u2i3MTeRj_Y4azlBsnmYVe9AtSOvMK6hnCLl_nKmPRwxByQ6DAH6ZttiR3WraPMOdZUo_W8jwJt15S48qjvZHnMGij&sa=X&ved=2ahUKEwi5qpa6sIaWAxW4Bu8CHYLmH4kQrrQLegQIHRAB",

  // Hand-picked testimonials copied from the Google Business profile.
  // Not live-fetched — update by hand when you want to feature a new one.
  // Not live-fetched — update by hand when you want to feature a new one.
  testimonials: [
    {
      name: "Vishal Nair",
      meta: "Local Guide · 160 reviews",
      rating: 5,
      timeAgo: "2 months ago",
      quote:
        "The place is nice and pleasant. The staff are welcoming, food is tasty. They have a huge screen for watching cricket and amazing songs sung by a singer. A pleasant and decent place to visit with kids.",
    },
  ],

  // Snapshot of aggregated third-party ratings (not live-fetched — update
  // the numbers here periodically from each platform's profile).
  reviewsSnapshot: {
    asOf: "August 2026",
    items: [
      { platform: "Zomato", rating: 4.1, count: 1837, href: "https://www.zomato.com/mumbai/chulha-village-hiranandani-estate-thane-west-thane/book" },
      { platform: "Swiggy", rating: 4.1, count: 7093, href: "https://www.swiggy.com/restaurants/mumbai/thane-west/chulha-village-925966/dineout" },
      { platform: "Facebook", rating: 2.7, count: 7, href: "[FACEBOOK URL]" },
    ],
  },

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
  // Online menu / ordering platform (Petpooja).
  menuOnlineHref: "https://chullhavillage.petpooja.com",

  // Crowd-sourced price-per-person spread, as shown on Google's business
  // listing — bucket percentages are visually estimated from that chart
  // (Google doesn't publish exact figures), not exact survey data.
  priceDistribution: {
    reportedBy: 1134,
    asOf: "August 2026",
    buckets: [
      { label: "₹400–600", percent: 92 },
      { label: "₹600–800", percent: 100 },
      { label: "₹800–1,000", percent: 46 },
      { label: "₹1,000–1,200", percent: 22 },
      { label: "₹1,200–1,400", percent: 18 },
    ],
  },

  // Third-party reservation / dine-out platforms.
  reservationPlatforms: [
    { name: "Zomato", href: "https://www.zomato.com/mumbai/chulha-village-hiranandani-estate-thane-west-thane/book" },
    { name: "Swiggy Dineout", href: "https://www.swiggy.com/restaurants/mumbai/thane-west/chulha-village-925966/dineout" },
    { name: "EazyDiner", href: "https://www.eazydiner.com/mumbai/chulha-village-hiranandani-estate-thane-region-656107" },
    { name: "District", href: "https://www.district.in/dining/mumbai/chulha-village-hiranandani-estate-thane-west-thane/book?utm_source=rwg" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
