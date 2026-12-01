import dishesData from "../data/dishes.json";
import type { Dishes } from "../types/dishes";

const allDishes = dishesData as unknown as Dishes[];

export const getIndianDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "indian");
};

export const getItalianDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "italian");
};

export const getMexicanDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "mexican");
};

export const getChineseDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "chinese");
};

export const getJapaneseDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "japanese");
};

export const getKoreanDishes = async (): Promise<Dishes[]> => {
  return allDishes.filter((dish) => dish.category.toLowerCase() === "korean");
};
