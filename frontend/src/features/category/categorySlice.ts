// features/category/categorySlice.ts
import type { Category } from '../../types';
import { createSlice } from '@reduxjs/toolkit';
import { fetchCategories } from './categoryThunks';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

interface CategoryState {
  list: {
    items: Category[];
    status: Status;
    error: string | null;
  };
}

const initialState: CategoryState = {
  list: { items: [], status: 'idle', error: null },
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
      });
  },
});

export default categorySlice.reducer;
