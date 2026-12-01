import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginRequired() {
  return (
    <div className="min-h-[75vh] bg-[#FAF9F6] text-[#1C2526] flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full rounded-3xl border border-stone-200/80 bg-white p-8 sm:p-10 text-center shadow-[0_12px_36px_rgba(28,37,38,0.06)]"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF3EE] text-[#E86A33]">
          <Lock size={28} />
        </div>

        <h2 className="text-3xl font-serif font-bold text-[#1C2526] mb-3">
          Sign In Required
        </h2>

        <p className="text-[#636E72] text-sm leading-relaxed mb-8">
          Please log in to view your bag, customize quantities, and complete your order.
        </p>

        <Link
          to="/auth/login"
          className="inline-flex items-center justify-center rounded-full bg-[#E86A33] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D45924]"
        >
          Sign In to Continue
        </Link>
      </motion.div>
    </div>
  );
}
