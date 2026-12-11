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