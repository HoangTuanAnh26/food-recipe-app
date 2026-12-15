import { apiClient } from './apiClient';
import type { MealDbMealDetailResponse } from './mealdb/mealdbTypes';
import { mapMealDetail } from './mealdb/mealdbMappers';
import type { MealDetail } from '../types';
import { withMockRating } from './mock/mockRating';

export const recipeDetailApi = {
  getRecipeDetail: async (id: string): Promise<MealDetail | null> => {
    const res = await apiClient.get<MealDbMealDetailResponse>('/lookup.php', { params: { i: id } });
    const raw = res.data.meals?.[0];
    return raw ? withMockRating(mapMealDetail(raw)) : null;
  },
};