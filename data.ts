import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Pro Skate Skis 3000",
    category: "Skis",
    price: 450.00,
    image: "https://picsum.photos/400/300?random=1",
    description: "Top-tier skating skis for competitive racers. Lightweight core with high-speed base structure.",
    rating: 4.8,
    reviews: 24
  },
  {
    id: 2,
    name: "Classic Tour Skis",
    category: "Skis",
    price: 220.00,
    image: "https://picsum.photos/400/300?random=2",
    description: "Reliable classic skis for all-day touring. Features integrated skin technology for perfect grip.",
    rating: 4.5,
    reviews: 18
  },
  {
    id: 3,
    name: "Carbon Race Poles",
    category: "Poles",
    price: 129.99,
    image: "https://picsum.photos/400/300?random=3",
    description: "Ultra-stiff 100% carbon poles for maximum power transfer.",
    rating: 4.9,
    reviews: 42
  },
  {
    id: 4,
    name: "Thermal Nordic Jacket",
    category: "Apparel",
    price: 185.00,
    image: "https://picsum.photos/400/300?random=4",
    description: "Windproof front, breathable back. The perfect outer layer for cold training days.",
    rating: 4.6,
    reviews: 56
  },
  {
    id: 5,
    name: "Performance Tights",
    category: "Apparel",
    price: 95.00,
    image: "https://picsum.photos/400/300?random=5",
    description: "Fleeced-lined tights with articulated knees for freedom of movement.",
    rating: 4.4,
    reviews: 30
  },
  {
    id: 6,
    name: "Combi Boots Elite",
    category: "Boots",
    price: 280.00,
    image: "https://picsum.photos/400/300?random=6",
    description: "Versatile boots suitable for both skate and classic skiing. Superior ankle support.",
    rating: 4.7,
    reviews: 12
  },
  {
    id: 7,
    name: "Ski Wax Kit",
    category: "Accessories",
    price: 65.00,
    image: "https://picsum.photos/400/300?random=7",
    description: "Complete glide wax kit for various temperature ranges.",
    rating: 4.3,
    reviews: 8
  },
  {
    id: 8,
    name: "Hydration Belt",
    category: "Accessories",
    price: 45.00,
    image: "https://picsum.photos/400/300?random=8",
    description: "Insulated hydration belt to keep your drink from freezing on long hauls.",
    rating: 4.5,
    reviews: 35
  }
];

export const CATEGORIES = ["All", "Skis", "Boots", "Poles", "Apparel", "Accessories"];
