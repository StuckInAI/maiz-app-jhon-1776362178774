export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
  price?: string;
}

export interface Deal {
  id: number;
  title: string;
  description: string;
  bgColor: string;
  image?: string;
}

export interface FoodItem {
  id: number;
  name: string;
  restaurant: string;
  rating: number;
  reviews: number;
  image: string;
  liked?: boolean;
}

export interface SpotlightArticle {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
}
