// features/category/categoryThunks.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { categoryApi } from '../../services/categoryApi';
import type { Category, MealSummary } from '../../types';
import type { RootState } from '../../app/store';

export const fetchCategories = createAsyncThunk<Category[], void, { state: RootState }>(
  'category/fetchCategories',
  async () => {
    return await categoryApi.getCategories();
  },
  {
    condition: (_arg, { getState }) => {
      const status = getState().category.list.status;
      return status === 'idle' || status === 'failed';  // true = cho chạy, false = bỏ qua
    },
  }
);

export const fetchMealsByCategory = createAsyncThunk<
  MealSummary[],                // kiểu trả về khi thành công
  string,
  { state: RootState }
>(
  'category/fetchMealsByCategory',
  async (name) => {
    return categoryApi.getMealsByCategory(name);
  },
  {
    condition: (name, { getState }) => {
      const entry = getState().category.mealsByCategory[name];
      return !entry || entry.status === 'failed';
    },
  }
)