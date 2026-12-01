import { useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Menu, X, ShoppingBag, User } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { type Variants } from 'framer-motion'
import useAuth from "../hooks/useAuth";
import BrandLogo from "./BrandLogo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { to: "/public/Menu", label: "Menu" },
    { to: "/public/About", label: "Our Story" },
    { to: "/public/BookATable", label: "Book a Table" },
    { to: "/public/Contact", label: "Contact" },
  ]

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to === "/public/Contact") {
      e.preventDefault()
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      })
      setIsOpen(false)
    } else {
      setIsOpen(false)
    }
  }

  const sidebarVariants: Variants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.07,
        delayChildren: 0.1
      }
    }
  }

  const menuItemVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    open: { opacity: 1, x: 0 }
  }

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/70 px-5 sm:px-10"
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between py-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer"
            onClick={() => navigate({ to: '/public' })}
          >
            <BrandLogo size="md" />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#636E72]">
            {navLinks.map((link) => (
              <motion.div key={link.to} whileHover={{ y: -1 }}>
                <Link
                  to={link.to}
                  onClick={(e) => handleLinkClick(e, link.to)}
                  className="hover:text-[#E86A33] transition-colors py-1"
                  activeProps={{ className: "text-[#E86A33] font-semibold" }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <div className="h-5 w-px bg-stone-200" />

            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-2.5 rounded-full bg-white border border-stone-200/80 text-[#1C2526] hover:border-[#E86A33] hover:text-[#E86A33] shadow-xs transition-all"
              aria-label="Cart"
            >
              <ShoppingBag size={19} />
            </motion.button>

            {!loading && (
              isAuthenticated ? (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate({ to: "/public/profile" })}
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#109B7A] text-white text-sm font-semibold shadow-sm hover:bg-[#0D8266] transition-all"
                  aria-label="Profile"
                >
                  <User size={16} />
                  <span>Account</span>
                </motion.button>
              ) : (
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    to="/auth/Register"
                    className="px-5 py-2.5 bg-[#109B7A] text-white rounded-full text-sm font-semibold shadow-sm hover:bg-[#0D8266] transition-all inline-block"
                  >
                    Join Now
                  </Link>
                </motion.div>
              )
            )}
          </div>

          {/* Mobile Navigation Icons */}
          <div className="flex items-center gap-2.5 md:hidden">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => navigate({ to: '/public/Cart' })}
              className="cursor-pointer p-2 rounded-full bg-white border border-stone-200 text-[#1C2526]"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={toggleSidebar}
              className="cursor-pointer p-2 rounded-full bg-white border border-stone-200 text-[#1C2526]"
              aria-label="Toggle Menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {isOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer & Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[#1C2526]/40 backdrop-blur-xs"
              onClick={() => setIsOpen(false)}
            />

            <motion.aside
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 z-50 h-full w-72 bg-[#FAF9F6] border-l border-stone-200 shadow-2xl flex flex-col justify-between"
            >
              <div className="flex flex-col p-6 gap-8">
                <div className="flex justify-between items-center pb-4 border-b border-stone-200">
                  <BrandLogo size="sm" />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full bg-white border border-stone-200 text-[#636E72] hover:text-[#1C2526] cursor-pointer"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                <nav className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <motion.div key={link.to} variants={menuItemVariants}>
                      <Link
                        to={link.to}
                        onClick={(e) => handleLinkClick(e, link.to)}
                        className="text-[#636E72] text-base font-medium hover:text-[#E86A33] transition-colors block"
                        activeProps={{ className: "text-[#E86A33] font-bold" }}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {!loading && (
                isAuthenticated ? (
                  <motion.div variants={menuItemVariants} className="p-6 border-t border-stone-200 bg-white">
                    <Link
                      to="/public/profile"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-3 bg-[#109B7A] text-white font-semibold rounded-full hover:bg-[#0D8266] transition"
                    >
                      <User size={18} /> Account
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div variants={menuItemVariants} className="p-6 border-t border-stone-200 bg-white">
                    <Link
                      to="/auth/Register"
                      onClick={() => setIsOpen(false)}
                      className="block text-center w-full py-3 bg-[#109B7A] text-white font-semibold rounded-full hover:bg-[#0D8266] transition"
                    >
                      Join Now
                    </Link>
                  </motion.div>
                )
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
