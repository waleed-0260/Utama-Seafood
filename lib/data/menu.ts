export type MenuCategory =
  | "steamboat"
  | "grilled"
  | "veggies"
  | "snacks"
  | "desserts"
  | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number | null;
  isMarketPrice: boolean;
  category: MenuCategory;
  seasonal?: boolean;
};

export const menuCategories: { id: MenuCategory; label: string }[] = [
  { id: "steamboat", label: "Steamboat" },
  { id: "grilled", label: "Grilled & Cooked" },
  { id: "veggies", label: "Farm Veggies" },
  { id: "snacks", label: "Snacks & Sides" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export const menuItems: MenuItem[] = [
  // Steamboat
  {
    id: "clear-broth-base",
    name: "Clear Broth Steamboat Base",
    description: "Light, fragrant clear broth simmered with farm vegetables.",
    price: 15,
    isMarketPrice: false,
    category: "steamboat",
  },
  {
    id: "tom-yum-base",
    name: "Tom Yum Steamboat Base",
    description: "Sour, spicy tom yum broth to warm up a kampung evening.",
    price: 15,
    isMarketPrice: false,
    category: "steamboat",
  },
  {
    id: "herbal-broth-base",
    name: "Herbal Broth Steamboat Base",
    description: "Slow-brewed herbal broth with a comforting depth.",
    price: 15,
    isMarketPrice: false,
    category: "steamboat",
  },
  {
    id: "seabass-pot",
    name: "Fresh Seabass (add to pot)",
    description: "Live seabass, raised on-site, added fresh to your steamboat.",
    price: null,
    isMarketPrice: true,
    category: "steamboat",
  },
  {
    id: "patin-pot",
    name: "Fresh Patin (add to pot)",
    description: "Red Tail Patin from our aquaponic tanks, added to your pot.",
    price: null,
    isMarketPrice: true,
    category: "steamboat",
  },
  {
    id: "prawns-pot",
    name: "Fresh Prawns (add to pot)",
    description: "Prawns from your own catch or our stock, cooked in the pot.",
    price: null,
    isMarketPrice: true,
    category: "steamboat",
  },
  // Grilled & Cooked
  {
    id: "steamed-seabass-soy",
    name: "Steamed Seabass — Superior Soy Sauce",
    description: "Whole seabass steamed with superior soy sauce and scallion.",
    price: null,
    isMarketPrice: true,
    category: "grilled",
  },
  {
    id: "seabass-sweet-sour",
    name: "Seabass Sweet & Sour",
    description: "Crispy fried seabass tossed in a tangy sweet & sour sauce.",
    price: null,
    isMarketPrice: true,
    category: "grilled",
  },
  {
    id: "patin-indonesian-curry",
    name: "Steamed Patin — Indonesian Curry",
    description: "Patin steamed in a rich, spiced Indonesian curry sauce.",
    price: null,
    isMarketPrice: true,
    category: "grilled",
  },
  {
    id: "red-tail-patin",
    name: "Red Tail Patin (~1 kg)",
    description: "A whole farm-raised Red Tail Patin, cooked to your liking.",
    price: 118,
    isMarketPrice: false,
    category: "grilled",
  },
  {
    id: "fried-chicken-wings",
    name: "Signature Fried Chicken Wings (3 pcs)",
    description: "House-marinated wings, fried golden and crisp.",
    price: 12,
    isMarketPrice: false,
    category: "grilled",
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    description: "Classic wok-fried rice with egg and vegetables.",
    price: 10,
    isMarketPrice: false,
    category: "grilled",
  },
  {
    id: "mee-goreng",
    name: "Mee Goreng",
    description: "Stir-fried noodles, kampung-style.",
    price: 10,
    isMarketPrice: false,
    category: "grilled",
  },
  // Farm Veggies
  {
    id: "stir-fried-kailan",
    name: "Stir-Fried Kailan",
    description: "Farm-harvested kailan, wok-tossed with garlic.",
    price: 12,
    isMarketPrice: false,
    category: "veggies",
  },
  {
    id: "kangkong-belacan",
    name: "Kangkong Belacan",
    description: "Water spinach stir-fried in fragrant belacan sauce.",
    price: 10,
    isMarketPrice: false,
    category: "veggies",
  },
  {
    id: "sweet-potato-leaf",
    name: "Stir-Fried Sweet Potato Leaf",
    description: "Tender sweet potato leaves, simply stir-fried with garlic.",
    price: 10,
    isMarketPrice: false,
    category: "veggies",
  },
  {
    id: "siew-bak-choy",
    name: "Siew Bak Choy with Garlic",
    description: "Farm-fresh siew bak choy, lightly wok-fried.",
    price: 10,
    isMarketPrice: false,
    category: "veggies",
  },
  {
    id: "mixed-farm-greens",
    name: "Mixed Farm Greens",
    description: "A medley of the day's pesticide-free harvest, stir-fried.",
    price: 12,
    isMarketPrice: false,
    category: "veggies",
  },
  // Snacks & Sides
  {
    id: "steamed-rice",
    name: "Steamed White Rice",
    description: "A bowl of steamed white rice.",
    price: 2,
    isMarketPrice: false,
    category: "snacks",
  },
  {
    id: "organic-fruits",
    name: "Organic Fruits (seasonal)",
    description: "Seasonal organic fruits from our kampung consignment partner.",
    price: 8,
    isMarketPrice: false,
    category: "snacks",
    seasonal: true,
  },
  // Desserts
  {
    id: "cendol",
    name: "Cendol",
    description: "Classic shaved-ice dessert with palm sugar and coconut milk.",
    price: 7.8,
    isMarketPrice: false,
    category: "desserts",
  },
  {
    id: "abc",
    name: "ABC (Air Batu Campur)",
    description: "Mixed shaved ice dessert loaded with toppings.",
    price: 8.8,
    isMarketPrice: false,
    category: "desserts",
  },
  // Drinks
  {
    id: "coconut-water",
    name: "Coconut Water",
    description: "Fresh whole coconut, served chilled.",
    price: 8,
    isMarketPrice: false,
    category: "drinks",
  },
  {
    id: "lime-juice",
    name: "Lime Juice",
    description: "Freshly squeezed lime, sweet and tart.",
    price: 6,
    isMarketPrice: false,
    category: "drinks",
  },
  {
    id: "soya-bean",
    name: "Soya Bean",
    description: "Traditional chilled soya bean drink.",
    price: 5,
    isMarketPrice: false,
    category: "drinks",
  },
  {
    id: "soft-drinks",
    name: "Soft Drinks",
    description: "Assorted canned soft drinks.",
    price: 4,
    isMarketPrice: false,
    category: "drinks",
  },
  {
    id: "chinese-tea",
    name: "Chinese Tea (pot)",
    description: "A pot of traditional Chinese tea.",
    price: 5,
    isMarketPrice: false,
    category: "drinks",
  },
];
