export interface AddToCartPayload {
  dish_id: number;
  quantity: number;
}

// export interface CartItem {
//   id: number;
//   cart_id: number;
//   dish_id: number;
//   name: string;
//   image_url: string;
//   quantity: number;
//   unit_price: number;
// }

export interface AddToCartResponse {
  success: boolean;
  message: string;
  data: CartItem[];
}



export interface CartItem {
    cart_id: number;
    cart_item_id: number;
    dish_id: number;
    name: string;
    description: string;
    image_url: string;
    quantity: number;
    unit_price: number;
    total_price: number;
}

export interface CartResponse {
    success: boolean;
    data: CartItem[];
}