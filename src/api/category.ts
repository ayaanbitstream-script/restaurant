import categoriesData from "../data/categories.json";
import type { Category } from "../types/category";

export const getCategories = async (): Promise<Category[]> => {
  return categoriesData as Category[];
};
