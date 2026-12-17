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

export interface Ingredient {
  name: string;
  measure: string;
}

export interface MealDetail {
  id: string;
  name: string;
  category: string;
  country: string | null;
  instructions: string[];
  thumbnail: string;
  tags: string| null;
  youtube: string | null;
  ingredients: Ingredient[];
  rating?: number;
}

// Trạng thái của một lần gọi API: dùng chung cho mọi slice
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
