export interface Recipe {
  name: string;
  description: string;
  steps: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  origin: string;
  price: number;
  /** URL or empty string — if empty the ProductCard renders a gradient + emoji */
  image: string;
  emoji: string;
  /** Tailwind gradient class, e.g. "from-amber-400 to-orange-500" */
  bgGradient: string;
  shortDescription: string;
  ingredients: string[];
  story: string;
  culturalBackground: string;
  process: string;
  bestUses: string[];
  recipes: Recipe[];
  brand: string;
  isVendorAdded?: boolean;
  contactEmail?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}
