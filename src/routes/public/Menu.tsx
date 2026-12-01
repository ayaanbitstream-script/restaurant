import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowUpRight, Utensils } from "lucide-react";
import { getCategories } from "../../api/category";
import type { Category } from "../../types/category";

import {
  getIndianDishes,
  getChineseDishes,
  getItalianDishes,
  getJapaneseDishes,
  getKoreanDishes,
  getMexicanDishes,
} from "../../api/dishes";

export const Route = createFileRoute("/public/Menu")({
  component: MenuCategories,
});

export const categoryApiMap = {
  Indian: getIndianDishes,
  Chinese: getChineseDishes,
  Italian: getItalianDishes,
  Japanese: getJapaneseDishes,
  Korean: getKoreanDishes,
  Mexican: getMexicanDishes,
};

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
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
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

function MenuCategories() {
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(allCategories.length / itemsPerPage);

  const navigate = useNavigate();

  const paginatedCategories = allCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    document.title = "Menu Categories | Saffron & Salt";
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const categories = await getCategories();
        setAllCategories(categories);
      } catch (err) {
        console.error(err);
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 50);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#636E72] flex items-center justify-center p-8">
        <div className="animate-pulse font-medium">Loading culinary categories...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-red-600 flex items-center justify-center p-8">
        {error}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#1C2526] px-5 sm:px-10 py-14 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EE] px-4 py-1.5 text-xs font-semibold text-[#E86A33] mb-4">
            <Utensils size={14} />
            <span>Global Kitchens</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C2526] mb-4">
            Explore Our <span className="text-[#E86A33]">Menu Categories</span>
          </h1>
          <p className="text-[#636E72] text-sm sm:text-base leading-relaxed">
            Select a culinary tradition to discover handcrafted dishes, chef specials, and fresh daily preparations.
          </p>
        </motion.div>

        {/* Card Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={gridContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {paginatedCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-[0_8px_30px_rgba(28,37,38,0.04)] hover:shadow-[0_18px_40px_rgba(28,37,38,0.09)] hover:border-[#E86A33]/30 transition-all cursor-pointer flex flex-col"
                onClick={() =>
                  navigate({
                    to: "/public/dishes/$menu",
                    params: {
                      menu: category.name,
                    },
                  })
                }
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F1EC]">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#E86A33] px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                    {category.itemCount}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-serif font-bold text-[#1C2526] group-hover:text-[#E86A33] transition-colors">
                        {category.name}
                      </h3>
                      <span className="w-9 h-9 rounded-full bg-[#F3F1EC] group-hover:bg-[#E86A33] group-hover:text-white flex items-center justify-center text-[#1C2526] transition-colors">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <p className="text-sm text-[#636E72] leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#109B7A]">
                    <span>Browse {category.name} Dishes</span>
                    <span>→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-12 flex justify-center items-center gap-4"
          >
            <button
              className="px-5 py-2.5 rounded-full bg-white border border-stone-200 text-sm font-semibold text-[#1C2526] hover:border-[#E86A33] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>

            <span className="text-sm font-semibold text-[#636E72]">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="px-5 py-2.5 rounded-full bg-white border border-stone-200 text-sm font-semibold text-[#1C2526] hover:border-[#E86A33] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
