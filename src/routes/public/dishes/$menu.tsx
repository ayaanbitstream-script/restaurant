import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Clock, Leaf } from "lucide-react";
import { getCart } from "@/api/cart";

import type { Dishes } from "@/types/dishes";
import type { CartItem } from "@/types/cart";
import CartControls from "@/components/cartControls";

import { categoryApiMap } from "../Menu";

export const Route = createFileRoute("/public/dishes/$menu")({
  component: DishesPage,
});

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function DishesPage() {
  const { menu } = Route.useParams();
  const [dishes, setDishes] = useState<Dishes[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = `${menu} Dishes | Saffron & Salt`;
  }, [menu]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const apiFunction =
          categoryApiMap[menu as keyof typeof categoryApiMap];

        if (!apiFunction) {
          throw new Error("Category API not found");
        }

        const dishData = await apiFunction();
        setDishes(dishData);

        try {
          const cartRes = await getCart();
          setCartItems(cartRes.data);
        } catch {
          setCartItems([]);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load dishes");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [menu]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#636E72] flex items-center justify-center p-8">
        <div className="animate-pulse font-medium">Preparing {menu} menu...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-red-600 flex items-center justify-center p-8">
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#1C2526] px-5 sm:px-10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/public/Menu"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-4 py-2 text-xs font-semibold text-[#636E72] hover:text-[#E86A33] hover:border-[#E86A33]/40 shadow-2xs transition"
          >
            <ArrowLeft size={14} />
            <span>Back to All Cuisines</span>
          </Link>
        </div>

        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block rounded-full bg-[#E6F7F2] px-4 py-1 text-xs font-semibold text-[#109B7A] mb-3">
            Handcrafted Specialties
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C2526] mb-3 capitalize">
            {menu} <span className="text-[#E86A33]">Dishes</span>
          </h1>
          <p className="text-[#636E72] text-sm sm:text-base">
            Explore our exceptional selection of {menu.toLowerCase()} favorites prepared fresh to order.
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {dishes.map((dish) => {
            const cartItem = cartItems.find(
              (item) => item.dish_id === dish.id
            );
            const isVeg = dish.food_type?.toLowerCase() === "veg";

            return (
              <motion.div
                key={dish.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl border border-stone-200/80 p-5 shadow-[0_8px_28px_rgba(28,37,38,0.04)] hover:shadow-[0_16px_38px_rgba(28,37,38,0.09)] transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F3F1EC] mb-4">
                    <img
                      src={dish.image_url}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Dietary Pill */}
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs ${
                        isVeg
                          ? "bg-[#E6F7F2] text-[#109B7A]"
                          : "bg-[#FFF3EE] text-[#E86A33]"
                      }`}
                    >
                      <Leaf size={11} />
                      {dish.food_type}
                    </span>

                    {/* Price Pill */}
                    <span className="absolute top-3 right-3 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-1 text-sm font-extrabold text-[#1C2526] shadow-xs">
                      ₹{dish.price}
                    </span>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs text-[#636E72] mb-1.5">
                    <span className="font-medium">{dish.itemCount}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} className="text-[#E86A33]" />
                      {dish.cook_time} mins
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-serif font-bold text-[#1C2526] mb-2 group-hover:text-[#E86A33] transition-colors">
                    {dish.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#636E72] leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                {/* Add / Quantity Controls */}
                <CartControls
                  dishId={dish.id}
                  cartItemId={cartItem?.cart_item_id}
                  quantity={cartItem?.quantity ?? 0}
                  onChange={(newQty, cartItemId) => {
                    setCartItems((prev) => {
                      if (newQty === 0) {
                        return prev.filter(
                          (item) => item.cart_item_id !== cartItemId
                        );
                      }

                      const existing = prev.find(
                        (item) => item.dish_id === dish.id
                      );

                      if (existing) {
                        return prev.map((item) =>
                          item.dish_id === dish.id
                            ? {
                                ...item,
                                quantity: newQty,
                                total_price:
                                  item.unit_price * newQty,
                              }
                            : item
                        );
                      }

                      return [
                        ...prev,
                        {
                          cart_id: 0,
                          cart_item_id: cartItemId!,
                          dish_id: dish.id,
                          name: dish.name,
                          description: dish.description,
                          image_url: dish.image_url,
                          quantity: newQty,
                          unit_price: Number(dish.price),
                          total_price: Number(dish.price) * newQty,
                        },
                      ];
                    });
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </main>
  );
}
