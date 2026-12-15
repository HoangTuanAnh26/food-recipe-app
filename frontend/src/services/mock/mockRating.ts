// services/mock/mockRating.ts
// Rating giả cho tới khi có BE. Xóa file này khi API trả rating thật.
import type { MealSummary } from '../../types';

const MIN_RATING = 3.5;
const STEPS = 16;

// Cùng một id luôn cho cùng một điểm.
const ratingFromId = (id: string): number => {
  const seed = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const step = seed % STEPS;
  return Math.round((MIN_RATING + step * 0.1) * 10) / 10;
};

export const withMockRating = <T extends { id: string }>(meal: T): T & { rating: number } => ({
  ...meal,
  rating: ratingFromId(meal.id),
});

// meal.id (chuỗi)  →  seed (số)  →  step (0..15)  →  rating (3.5..5.0)  →  meal mới có rating