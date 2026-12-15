import type { RootState } from '../../app/store';
import type { RecipeDetailEntry } from './recipeDetailSlice';

const EMPTY_ENTRY: RecipeDetailEntry = { item: null, status: 'idle', error: null };

export const selectRecipeDetail = (state: RootState, id: string) =>
    state.recipeDetail.byId[id] ?? EMPTY_ENTRY;