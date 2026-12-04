// services/categoryApi.ts
import { apiClient } from './apiClient';
import type { MealDbCategoriesResponse } from './mealdb/mealdbTypes';
import { mapCategory } from './mealdb/mealdbMappers';
import type { Category } from '../types';

export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    // throw new Error('test');
    //  Khi test state Error them dong nay la OK
    const res = await apiClient.get<MealDbCategoriesResponse>('/categories.php');
    return res.data.categories.map(mapCategory);
  },
}