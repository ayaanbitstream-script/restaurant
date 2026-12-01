import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { clearCart, getCart } from "@/api/cart";
import { type CartItem } from "@/types/cart";
import CartControls from "@/components/cartControls";
import useAuth from "@/hooks/useAuth";
import LoginRequired from "../../components/LoginRequired";

export const Route = createFileRoute("/public/Cart")({
  component: Cart,
});

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: { duration: 0.25, ease: "easeInOut" },
  },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    document.title = "Your Bag | Saffron & Salt";
  }, []);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        const res = await getCart();
        setCartItems(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.unit_price) * Number(item.quantity),
    0
  );

  const handleCheckout = async () => {
    await clearCart();
    setCartItems([]);
    toast.success("Order placed successfully! Your kitchen ticket is active.");
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[75vh] bg-[#FAF9F6] text-[#636E72] flex items-center justify-center p-8">
        <div className="animate-pulse font-medium">Loading your order bag...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginRequired />;
  }

  if (error) {
    return (
      <div className="min-h-[75vh] bg-[#FAF9F6] text-red-600 flex items-center justify-center p-8">
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <main className="min-h-[80vh] bg-[#FAF9F6] text-[#1C2526] px-5 sm:px-10 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EE] px-3.5 py-1 text-xs font-semibold text-[#E86A33] mb-3">
            <ShoppingBag size={13} />
            <span>Fresh Kitchen Order</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1C2526]">
            Your Order <span className="text-[#E86A33]">Bag</span>
          </h1>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-3xl border border-stone-200/80 p-12 sm:p-16 text-center shadow-xs"
          >
            <div className="mx-auto w-16 h-16 rounded-2xl bg-[#F3F1EC] text-[#636E72] flex items-center justify-center mb-5">
              <ShoppingBag size={28} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#1C2526] mb-2">
              Your bag is currently empty
            </h2>
            <p className="text-sm text-[#636E72] max-w-md mx-auto mb-8">
              Explore our six global kitchens and add freshly prepared dishes to begin your order.
            </p>
            <Link
              to="/public/Menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#E86A33] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D45924] transition shadow-xs"
            >
              <span>Browse Menu</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items Column */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-4"
            >
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.cart_item_id}
                    variants={itemVariants}
                    layout
                    exit="exit"
                    className="bg-white rounded-3xl border border-stone-200/80 p-4 sm:p-5 shadow-[0_6px_24px_rgba(28,37,38,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl shrink-0 bg-[#F3F1EC]"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg font-serif font-bold text-[#1C2526] truncate">
                          {item.name}
                        </h3>

                        <p className="text-xs text-[#636E72] line-clamp-1 mt-0.5">
                          {item.description}
                        </p>

                        <p className="text-xs font-semibold text-[#109B7A] mt-1">
                          ₹{item.unit_price} each
                        </p>

                        <div className="w-36">
                          <CartControls
                            dishId={item.dish_id}
                            cartItemId={item.cart_item_id}
                            quantity={item.quantity}
                            onChange={(newQty) => {
                              if (newQty === 0) {
                                setCartItems((prev) =>
                                  prev.filter(
                                    (cartItem) =>
                                      cartItem.cart_item_id !==
                                      item.cart_item_id
                                  )
                                );
                              } else {
                                setCartItems((prev) =>
                                  prev.map((cartItem) =>
                                    cartItem.cart_item_id ===
                                    item.cart_item_id
                                      ? {
                                          ...cartItem,
                                          quantity: newQty,
                                          total_price:
                                            Number(cartItem.unit_price) *
                                            newQty,
                                        }
                                      : cartItem
                                  )
                                );
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center justify-between sm:items-end shrink-0 border-t border-stone-100 pt-3 sm:border-0 sm:pt-0">
                      <span className="text-xs text-[#636E72] sm:hidden">
                        Item Total
                      </span>
                      <span className="font-extrabold text-lg text-[#1C2526] whitespace-nowrap">
                        ₹
                        {(
                          Number(item.unit_price) * Number(item.quantity)
                        ).toFixed(2)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Order Summary Column */}
            <motion.div
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 shadow-[0_12px_36px_rgba(28,37,38,0.05)] sticky top-28"
            >
              <h2 className="text-xl font-serif font-bold text-[#1C2526] mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm text-[#636E72] pb-5 border-b border-stone-100">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-[#1C2526]">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Kitchen Packaging</span>
                  <span className="font-semibold text-[#109B7A]">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-5 font-extrabold text-xl text-[#1C2526]">
                <span>Total Payable</span>
                <span className="text-[#E86A33]">₹{subtotal.toFixed(2)}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 bg-[#109B7A] text-white py-4 font-semibold text-sm rounded-full hover:bg-[#0D8266] shadow-sm transition"
              >
                <Sparkles size={16} />
                <span>Place Order Now</span>
              </motion.button>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}
