import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  addToCart,
  removeCartItem,
  updateCartItem,
} from "@/api/cart";

interface CartControlsProps {
  dishId: number;
  cartItemId?: number;
  quantity?: number;
  onChange?: (
    quantity: number,
    cartItemId?: number
  ) => void;
}

export default function CartControls({
  dishId,
  cartItemId,
  quantity = 0,
  onChange,
}: CartControlsProps) {
  const [qty, setQty] = useState(quantity);
  const [currentCartItemId, setCurrentCartItemId] =
    useState<number | undefined>(cartItemId);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQty(quantity);
  }, [quantity]);

  useEffect(() => {
    setCurrentCartItemId(cartItemId);
  }, [cartItemId]);

  const handleAdd = async () => {
    if (loading) return;

    try {
      setLoading(true);

      if (!currentCartItemId) {
        const promise = addToCart({
          dish_id: dishId,
          quantity: 1,
        });

        toast.promise(promise, {
          loading: "Adding to bag...",
          success: "Dish added to bag",
          error: "Failed to add dish",
        });

        const response = await promise;

        const item = response.data.find(
          (cartItem: any) =>
            Number(cartItem.dish_id) === Number(dishId)
        );

        if (!item) {
          throw new Error("Cart item not found");
        }

        const newQty = Number(item.quantity);
        const newCartItemId = Number(item.cart_item_id);

        setQty(newQty);
        setCurrentCartItemId(newCartItemId);

        onChange?.(newQty, newCartItemId);

        return;
      }

      const newQty = qty + 1;

      await toast.promise(
        updateCartItem(currentCartItemId, newQty),
        {
          loading: "Updating quantity...",
          success: "Quantity updated",
          error: (error) =>
            error?.response?.status === 401
              ? "Please login to update your bag"
              : "Failed to update quantity",
        }
      );

      setQty(newQty);
      onChange?.(newQty, currentCartItemId);
    } catch (error: any) {
      if (error?.response?.status === 401) {
        toast.error("Please login to continue");
        return;
      }

      toast.error("Failed to add dish");
    } finally {
      setLoading(false);
    }
  };

  const handleMinus = async () => {
    if (loading || !currentCartItemId || qty === 0) return;

    try {
      setLoading(true);

      if (qty === 1) {
        await toast.promise(
          removeCartItem(currentCartItemId),
          {
            loading: "Removing...",
            success: "Removed from bag",
            error: "Failed to remove",
          }
        );

        setQty(0);
        setCurrentCartItemId(undefined);

        onChange?.(0, undefined);

        return;
      }

      const newQty = qty - 1;

      await toast.promise(
        updateCartItem(currentCartItemId, newQty),
        {
          loading: "Updating...",
          success: "Quantity updated",
          error: "Failed to update",
        }
      );

      setQty(newQty);

      onChange?.(newQty, currentCartItemId);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 h-10 w-full">
      <AnimatePresence mode="wait" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add-button"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            onClick={handleAdd}
            className="flex h-full w-full items-center justify-center gap-2 rounded-full bg-[#E86A33] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-[#D45924] disabled:opacity-60 cursor-pointer"
          >
            <ShoppingBag size={16} />
            <span>Add to Bag</span>
          </motion.button>
        ) : (
          <motion.div
            key="quantity-controls"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="flex h-full w-full items-center justify-between rounded-full bg-[#FFF3EE] border border-[#E86A33]/30 px-1.5"
          >
            <motion.button
              whileTap={{ scale: 0.85 }}
              disabled={loading}
              onClick={handleMinus}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1C2526] shadow-xs transition hover:bg-[#E86A33] hover:text-white disabled:opacity-50 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </motion.button>

            <div className="flex-1 text-center overflow-hidden h-full flex items-center justify-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={qty}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-sm font-bold text-[#1C2526] block"
                >
                  {qty} in bag
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.button
              whileTap={{ scale: 0.85 }}
              disabled={loading}
              onClick={handleAdd}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E86A33] text-white shadow-xs transition hover:bg-[#D45924] disabled:opacity-50 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
