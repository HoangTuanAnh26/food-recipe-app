export interface Category {
  id: string;
  name: string;
  thumbnail: string;
  description: string;
}

export interface MealSummary {
  id: string;
  name: string;
  thumbnail: string;
  country: string | null;
  rating?: number;
}
