import { createAsyncThunk } from '@reduxjs/toolkit';
import { recipeDetailApi } from '../../services/recipeDetailApi';
import type { MealDetail } from '../../types';
import type { RootState } from '../../app/store';

export const fetchRecipeDetail = createAsyncThunk<MealDetail | null, string, { state: RootState }>(
    'recipeDetail/fetchRecipeDetail',
    async (id) => {
        return await recipeDetailApi.getRecipeDetail(id);
    },
    {
        condition: (id, { getState }) => {
            const status = getState().recipeDetail.byId[id]?.status;
            return status === undefined || status === 'failed'; 
        },
    }
);
