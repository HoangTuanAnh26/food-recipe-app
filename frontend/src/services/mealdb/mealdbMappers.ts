import type { MealDbCategory, MealDbMealSummary } from './mealdbTypes';
import type { Category, MealSummary } from '../../types';

export const mapCategory = (raw: MealDbCategory): Category => ({
  id: raw.idCategory,
  name: raw.strCategory,
  thumbnail: raw.strCategoryThumb,
  description: raw.strCategoryDescription,
});

export const mapMealSummary = (raw: MealDbMealSummary): MealSummary => ({
  id: raw.idMeal,
  name: raw.strMeal,
  thumbnail: raw.strMealThumb,
  country: raw.strCountry,
});