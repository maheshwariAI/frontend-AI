export interface Product {
  id: string;
  title: string;
  site: string;
  url: string;
  current_price: number;
  image_url: string;
  category: string;
  avg_price_30d: number;
  drop_percent: number;
  tracked_since: string;
  rating: number;
  reviews_count: number;
  pros: string[];
  cons: string[];
}

export interface PriceHistory {
  date: string;
  price: number;
}

export interface ShortLinkResponse {
  code: string;
  short_url: string;
  target_url: string;
}

export interface TrackProductRequest {
  url: string;
  site: string;
}

export interface DealFilters {
  site?: string;
  min_drop?: number;
  category?: string;
}
