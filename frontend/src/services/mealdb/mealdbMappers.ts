import type { MealDbCategory, MealDbMealSummary, MealDbMealDetail } from './mealdbTypes';
import type { Category, MealSummary, MealDetail, Ingredient } from '../../types';

export const mapCategory = (raw: MealDbCategory): Category => ({
  id: raw.idCategory,
  name: raw.strCategory,
  thumbnail: raw.strCategoryThumb,
  description: raw.strCategoryDescription,
});

export const mapMealSummary = (raw: MealDbMealSummary): MealSummary => ({
  id: raw.idMeal,
  name: raw.strMeal,
  thumbnail: raw.strMealThumb,
  country: raw.strCountry,
});

const extractIngredients = (meal: MealDbMealDetail): Ingredient[] => {
  const result: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (!name) continue;
    result.push({ name, measure: meal[`strMeasure${i}`]?.trim() ?? '' });
  }
  return result;
};

export const mapMealDetail = (raw: MealDbMealDetail): MealDetail => ({
  id: raw.idMeal,
  name: raw.strMeal,
  category: raw.strCategory,
  country: raw.strArea || null,
  // TODO: tách instructions thành từng bước (làm ở bước InstructionsPanel)
  instructions: raw.strInstructions,
  thumbnail: raw.strMealThumb,
  // TODO: tách tags thành mảng (làm ở bước InstructionsPanel)
  tags: raw.strTags || null,
  youtube: raw.strYoutube || null,
  ingredients: extractIngredients(raw),
});