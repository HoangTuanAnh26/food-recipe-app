import type { MealDbCategory } from './mealdbTypes';
import type { Category } from '../../types';

export const mapCategory = (raw: MealDbCategory): Category => ({
  id: raw.idCategory,
  name: raw.strCategory,
  thumbnail: raw.strCategoryThumb,
  description: raw.strCategoryDescription,
});