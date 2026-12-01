export interface Category {
  id: number;
  name: string;
  itemCount: string;
  description: string;
  image: string;
}

export interface CategoryResponse {
  success: boolean;
  res: Category[];
}