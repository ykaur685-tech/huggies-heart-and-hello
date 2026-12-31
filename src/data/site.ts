// Everything the owner is likely to edit lives in this folder.

export const site = {
  name: "HUGGIES",
  tagline: "A Little Hug in Every Sip.",
  description:
    "Freshly brewed coffee, handcrafted donuts and delicious bites. Your favourite little corner for comfort, conversations and good coffee.",
  address: {
    line1: "19255 Fraser Hwy #110",
    line2: "Surrey, BC V3S 7C9",
    country: "Canada",
  },
  phoneDisplay: "+1 604-427-4114",
  phoneHref: "tel:+16044274114",
  averageSpend: "CAD $10–20 per person",
  // Replace with the real profile links when they exist.
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

const mapQuery = encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.country}`,
);

export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

// Opening hours are not confirmed yet. Replace each value, e.g. "7:00 am – 6:00 pm".
export const HOURS_PLACEHOLDER = "To be confirmed";

export const openingHours: { day: string; hours: string }[] = [
  { day: "Monday", hours: HOURS_PLACEHOLDER },
  { day: "Tuesday", hours: HOURS_PLACEHOLDER },
  { day: "Wednesday", hours: HOURS_PLACEHOLDER },
  { day: "Thursday", hours: HOURS_PLACEHOLDER },
  { day: "Friday", hours: HOURS_PLACEHOLDER },
  { day: "Saturday", hours: HOURS_PLACEHOLDER },
  { day: "Sunday", hours: HOURS_PLACEHOLDER },
];

// Supplied business-reference information, not verified HUGGIES reviews.
export const referenceRating = {
  score: 4.3,
  outOf: 5,
  count: "1,043",
  source: "Google reviews",
};

export const referenceQuotes: string[] = [
  "I absolutely love this place—friendly staff, tasty Americano + donuts.",
  "Comfy environment, great selection of food and drinks.",
  "These hardworking folks beat chain coffee shops hands down!",
];
