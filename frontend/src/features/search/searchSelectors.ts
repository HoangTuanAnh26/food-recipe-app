import type { RootState } from '../../app/store';
import type { SearchEntry } from './searchSlice';
import { normalizeQuery } from './searchUtils';

const EMPTY_ENTRY: SearchEntry = { items: [], status: 'idle', error: null };

export const selectSearch = (state: RootState, q: string) =>
    state.search.byQuery[normalizeQuery(q)] ?? EMPTY_ENTRY;