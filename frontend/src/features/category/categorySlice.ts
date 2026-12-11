// features/category/categorySlice.ts
import type { Category, MealSummary } from '../../types';
import { createSlice } from '@reduxjs/toolkit';
import { fetchCategories, fetchMealsByCategory } from './categoryThunks';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface MealsEntry {
  items: MealSummary[];
  status: Status;
  error: string | null;
}

interface CategoryState {
  list: {
    items: Category[];
    status: Status;
    error: string | null;
  };
  mealsByCategory: Record<string, MealsEntry>;
}

const initialState: CategoryState = {
  list: { items: [], status: 'idle', error: null },
  mealsByCategory: {}
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.list.status = 'loading';
        state.list.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.list.status = 'succeeded';
        state.list.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.list.status = 'failed';
        state.list.error = action.error.message ?? 'Failed to load categories';
      })
      .addCase(fetchMealsByCategory.pending, (state, action) => {
        const name = action.meta.arg;  
        state.mealsByCategory[name] = { items: [], status: 'loading', error: null };
      })
      .addCase(fetchMealsByCategory.fulfilled, (state, action) => {
        const name = action.meta.arg;
        state.mealsByCategory[name] = { items: action.payload, status: 'succeeded', error: null };
      })
      .addCase(fetchMealsByCategory.rejected, (state, action) => {
        const name = action.meta.arg;
        state.mealsByCategory[name] = {
          items: [],
          status: 'failed',
          error: action.error.message ?? 'Failed to load meals',
        };
      });
  },
});

export default categorySlice.reducer;
