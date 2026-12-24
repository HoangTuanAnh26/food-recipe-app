import { apiClient } from './apiClient';
import type { MealDbMealDetailResponse } from './mealdb/mealdbTypes';
import { mapSearchResult } from './mealdb/mealdbMappers';
import type { MealSummary } from '../types';
import { withMockRating } from './mock/mockRating';

export const searchApi = {
    searchMeals: async (query: string): Promise<MealSummary[]> => {
        const q = query.trim();
        if (!q) return [];
        const res = await apiClient.get<MealDbMealDetailResponse>('/search.php', { params: { s: q } });
        return (res.data.meals ?? [])
            .map(mapSearchResult)
            .map(withMockRating);
    },
}