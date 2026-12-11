// services/categoryApi.ts
import { apiClient } from './apiClient';
import type { MealDbCategoriesResponse, MealDbMealsResponse } from './mealdb/mealdbTypes';
import { mapCategory, mapMealSummary } from './mealdb/mealdbMappers';
import type { Category, MealSummary } from '../types';
import { withMockRating } from './mock/mockRating';

export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    const res = await apiClient.get<MealDbCategoriesResponse>('/categories.php');
    return res.data.categories.map(mapCategory);
  },
  getMealsByCategory: async (name: string): Promise<MealSummary[]> => {
    const res = await apiClient.get<MealDbMealsResponse>('/filter.php', { params: { c: name } });
    return (res.data.meals ?? [])
    .map(mapMealSummary)
    .map(withMockRating);
  },
}