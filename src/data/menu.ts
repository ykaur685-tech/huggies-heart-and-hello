import { images } from "./images";

export type CategoryId = "coffee" | "specialty" | "donuts" | "meals";

export const categories: { id: CategoryId; label: string; short: string }[] = [
  { id: "coffee", label: "Coffee & Espresso", short: "Coffee" },
  { id: "specialty", label: "Specialty Drinks", short: "Specialty" },
  { id: "donuts", label: "Donuts & Bakery", short: "Donuts" },
  { id: "meals", label: "Breakfast & Light Meals", short: "Breakfast" },
];

export function isCategoryId(value: unknown): value is CategoryId {
  return categories.some((c) => c.id === value);
}

export function categoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

// Prices are not confirmed yet. Replace PRICE_PLACEHOLDER per item, e.g. price: "CAD $5.50".
export const PRICE_PLACEHOLDER = "CAD $—";

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: string;
  image?: string;
  /** CSS object-position for the photo crop */
  imagePosition?: string;
  featured?: boolean;
  tag?: string;
}

export const menuItems: MenuItem[] = [
  // Coffee & Espresso
  {
    id: "espresso-macchiato",
    name: "Espresso Macchiato",
    category: "coffee",
    description: "A short, bold espresso marked with a spoonful of silky milk foam.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "espresso-double-shot",
    name: "Espresso Double Shot",
    category: "coffee",
    description: "Two shots, pulled to order. Rich, syrupy and beautifully simple.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "coffee",
    description: "Espresso under a thick cap of velvety foam, finished with a dusting of cocoa.",
    price: PRICE_PLACEHOLDER,
    image: images.cappuccino,
    imagePosition: "44% 50%",
    featured: true,
  },
  {
    id: "americano",
    name: "Americano",
    category: "coffee",
    description: "Espresso lengthened with hot water for a smooth, easy-drinking cup.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "signature-lattes",
    name: "Signature Lattes",
    category: "coffee",
    description: "Our house lattes, steamed to order and poured with a little latte art.",
    price: PRICE_PLACEHOLDER,
    image: images.barista,
  },
  // Specialty Drinks
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "specialty",
    description: "Whisked matcha and steamed milk. Earthy, creamy and gently sweet.",
    price: PRICE_PLACEHOLDER,
    image: images.matchaLatte,
    featured: true,
  },
  {
    id: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    category: "specialty",
    description: "Espresso over ice with sweet, creamy milk. Cool, smooth and indulgent.",
    price: PRICE_PLACEHOLDER,
    image: images.icedSpanishLatte,
    featured: true,
  },
  {
    id: "cardamom-signature-latte",
    name: "Cardamom Signature Latte",
    category: "specialty",
    description: "A warming latte scented with fragrant cardamom. A house favourite.",
    price: PRICE_PLACEHOLDER,
    tag: "Signature",
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    category: "specialty",
    description: "Rich, velvety chocolate with steamed milk. A proper hug in a mug.",
    price: PRICE_PLACEHOLDER,
    image: images.hotChocolate,
    featured: true,
  },
  // Donuts & Bakery
  {
    id: "the-homer-donut",
    name: "The Homer Donut",
    category: "donuts",
    description: "The classic everyone smiles at: pink glaze and a shower of rainbow sprinkles.",
    price: PRICE_PLACEHOLDER,
    image: images.homerDonut,
    featured: true,
  },
  {
    id: "toffee-crunch-donut",
    name: "Toffee Crunch Donut",
    category: "donuts",
    description: "Caramel glaze piled with golden, buttery toffee crunch.",
    price: PRICE_PLACEHOLDER,
    image: images.toffeeDonut,
    featured: true,
  },
  {
    id: "oreo-donut",
    name: "Oreo Donut",
    category: "donuts",
    description: "Chocolate glaze and a generous cookies-and-cream crumble.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "vegan-donuts",
    name: "Vegan Donuts",
    category: "donuts",
    description: "Plant-based donuts with all of the softness and none of the compromise.",
    price: PRICE_PLACEHOLDER,
    tag: "Vegan",
  },
  {
    id: "the-big-mini-donut",
    name: "The Big Mini Donut",
    category: "donuts",
    description: "Small in size, big on flavour. Perfect alongside a coffee.",
    price: PRICE_PLACEHOLDER,
    image: images.donutAssortment,
  },
  // Breakfast & Light Meals
  {
    id: "standard-bagel",
    name: "Standard Bagel",
    category: "meals",
    description: "A toasted bagel, simply done. An easy start to the day.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "breakfast-bagel",
    name: "Breakfast Bagel",
    category: "meals",
    description: "A toasted bagel, loaded up for a proper breakfast.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "american-toast-poached-egg",
    name: "American Toast with Poached Egg",
    category: "meals",
    description: "Golden toast topped with a softly poached egg.",
    price: PRICE_PLACEHOLDER,
  },
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    category: "meals",
    description: "Smashed avocado on toasted bread. Fresh, bright and satisfying.",
    price: PRICE_PLACEHOLDER,
    image: images.avocadoToast,
    tag: "Vegetarian",
  },
  {
    id: "veggie-pesto-panini",
    name: "Veggie Pesto Panini",
    category: "meals",
    description: "A pressed, golden panini with basil pesto, vegetables and melted cheese.",
    price: PRICE_PLACEHOLDER,
    image: images.panini,
    featured: true,
    tag: "Vegetarian",
  },
  {
    id: "buddha-bowl",
    name: "Buddha Bowl",
    category: "meals",
    description: "A colourful bowl of grains, greens and vegetables. Wholesome and filling.",
    price: PRICE_PLACEHOLDER,
    image: images.buddhaBowl,
    featured: true,
    tag: "Vegetarian",
  },
];

const featuredOrder = [
  "matcha-latte",
  "cappuccino",
  "iced-spanish-latte",
  "hot-chocolate",
  "the-homer-donut",
  "toffee-crunch-donut",
  "buddha-bowl",
  "veggie-pesto-panini",
];

export const featuredItems: MenuItem[] = featuredOrder.flatMap((id) => {
  const item = menuItems.find((m) => m.id === id);
  return item ? [item] : [];
});
