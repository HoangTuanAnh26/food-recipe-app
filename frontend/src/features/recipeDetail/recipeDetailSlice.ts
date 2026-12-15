import type { MealDetail } from '../../types';
import { createSlice } from '@reduxjs/toolkit';
import { fetchRecipeDetail } from './recipeDetailThunks';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface RecipeDetailEntry {
    item: MealDetail | null;
    status: Status;
    error: string | null;
}
interface RecipeDetailState {
    byId: Record<string, RecipeDetailEntry>;
}

const initialState: RecipeDetailState = { byId: {} };

const recipeDetailSlice = createSlice({
    name: 'recipeDetail',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipeDetail.pending, (state, action) => {
                state.byId[action.meta.arg] = { item: null, status: 'loading', error: null };
            })
            .addCase(fetchRecipeDetail.fulfilled, (state, action) => {
                state.byId[action.meta.arg] = { item: action.payload, status: 'succeeded', error: null };
            })
            .addCase(fetchRecipeDetail.rejected, (state, action) => {
                state.byId[action.meta.arg] = { item: null, status: 'failed', error: action.error.message ?? 'Failed to load recipe' };
            })
    }

});

export default recipeDetailSlice.reducer;