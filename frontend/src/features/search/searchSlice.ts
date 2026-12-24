import { createSlice } from '@reduxjs/toolkit';
import type { MealSummary, RequestStatus } from '../../types';
import { fetchSearch } from './searchThunks';
import { normalizeQuery } from './searchUtils';

export interface SearchEntry {
    items: MealSummary[];
    status: RequestStatus;
    error: string | null;
}
interface SearchState {
    byQuery: Record<string, SearchEntry>;
}

const initialState: SearchState = { byQuery: {} };

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSearch.pending, (state, action) => {
                state.byQuery[normalizeQuery(action.meta.arg)] = { items: [], status: 'loading', error: null };
            })
            .addCase(fetchSearch.fulfilled, (state, action) => {
                state.byQuery[normalizeQuery(action.meta.arg)] = { items: action.payload, status: 'succeeded', error: null };
            })
            .addCase(fetchSearch.rejected, (state, action) => {
                state.byQuery[normalizeQuery(action.meta.arg)] = {
                    items: [], status: 'failed', error: action.error.message ?? 'Failed to search meals',
                };
            });
    },
});

export default searchSlice.reducer;