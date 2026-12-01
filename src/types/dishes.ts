export interface Dishes {
  id: number;
  name: string;
  itemCount: string;
  description: string;
  image: string;
  price: string;
  discount: string;
  category:string;
  food_type: string;
  cook_time: number;
  image_url: string;
  is_available: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface DishesResponse {
  success: boolean;
  res: Dishes[];
}