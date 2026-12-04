export interface MealDbCategory {
  idCategory: string;   // id
  strCategory: string;   // tên
  strCategoryThumb: string;   // URL ảnh
  strCategoryDescription: string;   // mô tả
}

export interface MealDbCategoriesResponse {
  categories: MealDbCategory[];   // khóa ngoài cùng chứa cả danh sách
}