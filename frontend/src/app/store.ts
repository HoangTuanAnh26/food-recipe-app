// app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import categoryReducer from '../features/category/categorySlice';
import recipeDetailReducer from '../features/recipeDetail/recipeDetailSlice';
import searchReducer from '../features/search/searchSlice';

export const store = configureStore({
  reducer: {
    category: categoryReducer,
    recipeDetail: recipeDetailReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// categorySlice.ts  →  export reducer
//         ↓
// store.ts          →  đăng ký vào key `category`, xuất RootState
//         ↓
// categoryThunks.ts →  dùng RootState để getState() có kiểu đúng