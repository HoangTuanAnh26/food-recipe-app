// features/category/categoryThunks.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { categoryApi } from '../../services/categoryApi';
import type { Category } from '../../types';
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