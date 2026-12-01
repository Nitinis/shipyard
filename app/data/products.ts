export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  image: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Easy miles start here.",
    price: 129,
    category: "Sneakers",
    image: "/products/wave-runner.svg",
    accent: "#d8e6d5",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Breathable knit upper", "Responsive foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-form",
    name: "Trail Form",
    tagline: "Find your own way out.",
    price: 148,
    category: "Sneakers",
    image: "/products/trail-form.svg",
    accent: "#e9c69e",
    description:
      "A steady, grippy trail shoe made for changing ground, steep climbs, and long days outside.",
    specs: ["All-terrain rubber sole", "Reinforced toe cap", "Water-resistant upper", "Quick-lace system"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Your soundtrack, uninterrupted.",
    price: 89,
    category: "Audio",
    image: "/products/pulse-buds.svg",
    accent: "#ddd3ee",
    description:
      "Compact wireless earbuds with rich, balanced sound, active noise cancellation, and an all-day case.",
    specs: ["Active noise cancellation", "8-hour battery", "USB-C charging case", "IPX4 sweatproof"],
  },
  {
    id: "field-speaker",
    name: "Field Speaker",
    tagline: "Bring a little atmosphere.",
    price: 119,
    category: "Audio",
    image: "/products/field-speaker.svg",
    accent: "#f0d7c8",
    description:
      "A pocket-sized Bluetooth speaker with a warm, clear sound that travels from the desk to the campsite.",
    specs: ["Bluetooth 5.3", "12-hour playtime", "USB-C fast charge", "Dust and splash resistant"],
  },
  {
    id: "stride-watch",
    name: "Stride Watch",
    tagline: "A little more in your stride.",
    price: 199,
    category: "Wearables",
    image: "/products/stride-watch.svg",
    accent: "#cbdce7",
    description:
      "A focused fitness watch that tracks your routes, recovery, and daily movement without getting in the way.",
    specs: ["GPS route tracking", "Heart-rate monitor", "7-day battery life", "Water resistant to 50m"],
  },
  {
    id: "loop-band",
    name: "Loop Band",
    tagline: "Ready when you are.",
    price: 39,
    category: "Wearables",
    image: "/products/loop-band.svg",
    accent: "#e7d8ad",
    description:
      "A soft, lightweight everyday band designed to move comfortably from a workout to the rest of your day.",
    specs: ["Recycled woven fabric", "Adjustable fit", "Quick-release clasp", "Machine washable"],
  },
  {
    id: "orbit-lamp",
    name: "Orbit Lamp",
    tagline: "A softer kind of focus.",
    price: 74,
    category: "Gadgets",
    image: "/products/orbit-lamp.svg",
    accent: "#f0e2a8",
    description:
      "A compact, dimmable desk light with a warm glow for late-night ideas and early starts.",
    specs: ["Three brightness levels", "Warm LED light", "USB-C powered", "Adjustable neck"],
  },
  {
    id: "pocket-power",
    name: "Pocket Power",
    tagline: "Keep good things going.",
    price: 54,
    category: "Gadgets",
    image: "/products/pocket-power.svg",
    accent: "#c9dfd7",
    description:
      "A slim high-capacity power bank that gives your everyday devices a dependable charge wherever you go.",
    specs: ["10,000mAh capacity", "USB-C PD output", "Dual-device charging", "Carry-on friendly"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
