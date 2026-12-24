import { createAsyncThunk } from '@reduxjs/toolkit';
import type { MealSummary } from '../../types';
import type { RootState } from '../../app/store';
import { searchApi } from '../../services/searchApi';
import { normalizeQuery } from './searchUtils';

export const fetchSearch = createAsyncThunk<MealSummary[], string, { state: RootState }>(
  'search/fetchSearch',
  async (query) => {
    return await searchApi.searchMeals(normalizeQuery(query));
  },
  {
    condition: (query, { getState }) => {
      const q = normalizeQuery(query);
      if (!q) return false;                       // bỏ qua query rỗng
      const entry = getState().search.byQuery[q]; // cache theo từ khóa
      return !entry || entry.status === 'failed';
    },
  }
);