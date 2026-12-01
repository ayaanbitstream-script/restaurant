import dishesData from "../data/dishes.json";
import type {
  AddToCartPayload,
  AddToCartResponse,
  CartItem,
  CartResponse,
} from "../types/cart";

const CART_STORAGE_KEY = "foodie_cart_items";

const readCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeCart = (items: CartItem[]) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

export const addToCart = async (
  payload: AddToCartPayload
): Promise<AddToCartResponse> => {
  const items = readCart();
  const existingIndex = items.findIndex(
    (item) => Number(item.dish_id) === Number(payload.dish_id)
  );

  if (existingIndex !== -1) {
    const updatedQty = items[existingIndex].quantity + payload.quantity;
    items[existingIndex] = {
      ...items[existingIndex],
      quantity: updatedQty,
      total_price: Number(items[existingIndex].unit_price) * updatedQty,
    };
  } else {
    const dish = dishesData.find(
      (d) => Number(d.id) === Number(payload.dish_id)
    );
    if (!dish) {
      throw new Error("Dish not found");
    }

    const unitPrice = Number(dish.price);
    items.push({
      cart_id: 1,
      cart_item_id: Date.now() + Math.floor(Math.random() * 1000),
      dish_id: dish.id,
      name: dish.name,
      description: dish.description,
      image_url: dish.image_url,
      quantity: payload.quantity,
      unit_price: unitPrice,
      total_price: unitPrice * payload.quantity,
    });
  }

  writeCart(items);

  return {
    success: true,
    message: "Dish added to cart",
    data: items,
  };
};

export const getCart = async (): Promise<CartResponse> => {
  return {
    success: true,
    data: readCart(),
  };
};

export const updateCartItem = async (
  cartItemId: number,
  quantity: number
) => {
  const items = readCart();
  const updated = items
    .map((item) =>
      Number(item.cart_item_id) === Number(cartItemId)
        ? {
            ...item,
            quantity,
            total_price: Number(item.unit_price) * quantity,
          }
        : item
    )
    .filter((item) => item.quantity > 0);

  writeCart(updated);

  return {
    success: true,
    data: updated,
  };
};

export const removeCartItem = async (cartItemId: number) => {
  const items = readCart();
  const updated = items.filter(
    (item) => Number(item.cart_item_id) !== Number(cartItemId)
  );

  writeCart(updated);

  return {
    success: true,
    data: updated,
  };
};

export const clearCart = async () => {
  localStorage.removeItem(CART_STORAGE_KEY);
  return {
    success: true,
    data: [],
  };
};
