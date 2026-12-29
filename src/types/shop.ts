export type CollectionKey =
  | 'all'
  | 'best-sellers'
  | 'new-arrivals'
  | 'trending'
  | 'luxury'
  | 'special-offers';

export type OccasionKey =
  | 'personalized'
  | 'birthday'
  | 'anniversary'
  | 'wedding'
  | 'corporate';

export type CategorySlug =
  | 'hampers'
  | 'personalized'
  | 'fragrance'
  | 'tea-home'
  | 'wedding-anniversary'
  | 'corporate';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  categorySlug: CategorySlug;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  objectPosition?: string;
  cropScale?: number;
  alt: string;
  label?: string;
  collections: Exclude<CollectionKey, 'all'>[];
  occasions: OccasionKey[];
  description: string;
  contents: string[];
  personalizable?: boolean;
  ribbonDefault: string;
  leadTime: string;
}

export interface CategoryTile {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  count: number;
  image: string;
  objectPosition?: string;
  cropScale?: number;
  alt: string;
  targetCollection?: CollectionKey;
  targetOccasion?: OccasionKey;
  surfaceClass: string;
}

export interface RibbonOption {
  name: string;
  swatch: string;
  border: string;
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  ribbon: string;
  monogram?: string;
  giftNote?: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  itemCount: number;
  total: number;
  status: string;
  ribbonSummary: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  giftPurchased: string;
  rating: number;
  surface: string;
}
