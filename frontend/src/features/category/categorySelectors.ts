import type { RootState } from '../../app/store';
import type { MealsEntry } from './categorySlice';

const EMPTY_ENTRY: MealsEntry = { items: [], status: 'idle', error: null };

export const selectCategoryItems  = (state: RootState) => state.category.list.items;   // Category[]
export const selectCategoryStatus = (state: RootState) => state.category.list.status;  // 'idle' | 'loading' | 'succeeded' | 'failed'
export const selectCategoryError  = (state: RootState) => state.category.list.error;   // string | null

export const selectMealsByCategory = (state: RootState, name: string) =>
   state.category.mealsByCategory[name] ?? EMPTY_ENTRY;