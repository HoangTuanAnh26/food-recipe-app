export interface MealDbCategory {
  idCategory: string;   // id
  strCategory: string;   // tên
  strCategoryThumb: string;   // URL ảnh
  strCategoryDescription: string;   // mô tả
}

export interface MealDbCategoriesResponse {
  categories: MealDbCategory[];   // khóa ngoài cùng chứa cả danh sách
}

export interface MealDbMealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCountry: string | null;
}

export interface MealDbMealsResponse {
  meals: MealDbMealSummary[] | null;   // null khi không có kết quả
}

export interface MealDbMealDetail {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string | null;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  // strIngredient1..20, strMeasure1..20
  [key: `strIngredient${number}`]: string | null;
  [key: `strMeasure${number}`]: string | null;
}

export interface MealDbMealDetailResponse {
  meals: MealDbMealDetail[] | null;   // null khi id không tồn tại
}
