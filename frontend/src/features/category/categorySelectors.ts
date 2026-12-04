import type { RootState } from '../../app/store';

export const selectCategoryItems  = (state: RootState) => state.category.list.items;   // Category[]
export const selectCategoryStatus = (state: RootState) => state.category.list.status;  // 'idle' | 'loading' | 'succeeded' | 'failed'
export const selectCategoryError  = (state: RootState) => state.category.list.error;   // string | null