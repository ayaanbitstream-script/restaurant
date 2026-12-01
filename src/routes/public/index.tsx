import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowRight, Flame, Sparkles, Clock, UtensilsCrossed } from 'lucide-react'
import { toast } from 'sonner'
import { getCategories } from '../../api/category'
import { getIndianDishes, getItalianDishes, getJapaneseDishes } from '../../api/dishes'
import type { Category } from '../../types/category'
import type { Dishes } from '../../types/dishes'
import CartControls from '../../components/cartControls'

export const Route = createFileRoute('/public/')({ component: App })

const heroContainerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      staggerChildren: 0.14,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

function App() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [signatureDishes, setSignatureDishes] = useState<Dishes[]>([])
  const [newsletterEmail, setNewsletterEmail] = useState('')

  useEffect(() => {
    document.title = 'Home | Saffron & Salt | Artisanal Dining & Delivery'
  }, [])

  useEffect(() => {
    const loadHomeShowcase = async () => {
      try {
        const [cats, indian, italian, japanese] = await Promise.all([
          getCategories(),
          getIndianDishes(),
          getItalianDishes(),
          getJapaneseDishes(),
        ])
        setCategories(cats)
        setSignatureDishes([
          ...(indian.slice(0, 1)),
          ...(italian.slice(0, 1)),
          ...(japanese.slice(0, 1)),
        ])
      } catch (err) {
        console.error(err)
      }
    }
    loadHomeShowcase()
  }, [])

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    toast.success('Subscribed! Check your inbox for 15% off your next table.')
    setNewsletterEmail('')
  }

  return (
    <div className="bg-[#FAF9F6] text-[#1C2526] overflow-x-hidden">
      {/* 1. Editorial Split Hero Section */}
      <section className="relative max-w-7xl mx-auto px-5 sm:px-10 pt-10 pb-20 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6 text-left"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFF3EE] border border-[#E86A33]/20 px-4 py-1.5 text-xs font-semibold text-[#E86A33]"
            >
              <Sparkles size={14} />
              <span>Freshly Crafted • Farm-to-Table</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-bold leading-[1.12] tracking-tight text-[#1C2526]"
            >
              <span className="text-[#E86A33]">Delicious Dishes</span>
              <br />
              for Food Lovers
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#636E72] leading-relaxed max-w-lg"
            >
              We believe great food brings people together. Every dish at Saffron &amp; Salt is prepared with seasonal produce, regional spices, and genuine culinary craftsmanship.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate({ to: '/public/Menu' })}
                className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-[#E86A33] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(232,106,51,0.28)] hover:bg-[#D45924] transition-all"
              >
                <span>Explore Menu</span>
                <ArrowRight size={16} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate({ to: '/public/BookATable' })}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-7 py-3.5 text-sm font-semibold text-[#1C2526] hover:border-[#109B7A] hover:text-[#109B7A] shadow-xs transition-all"
              >
                <UtensilsCrossed size={16} />
                <span>Reserve a Table</span>
              </motion.button>
            </motion.div>

            {/* Quick Trust Pills */}
            <motion.div
              variants={itemVariants}
              className="pt-4 flex items-center gap-6 text-xs sm:text-sm text-[#636E72]"
            >
              <div>
                <span className="block font-serif font-bold text-xl text-[#1C2526]">36+</span>
                <span>Curated Dishes</span>
              </div>
              <div className="h-8 w-px bg-stone-200" />
              <div>
                <span className="block font-serif font-bold text-xl text-[#1C2526]">6</span>
                <span>Global Cuisines</span>
              </div>
              <div className="h-8 w-px bg-stone-200" />
              <div>
                <span className="block font-serif font-bold text-xl text-[#1C2526]">4.9 ★</span>
                <span>Guest Rating</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Plated Dish Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Soft Organic Backdrop Blob */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#FFF3EE] via-[#F3F1EC] to-[#E6F7F2] rounded-[3rem] -rotate-3 -z-10" />

            <div className="relative w-full max-w-md aspect-square rounded-full p-4 bg-white shadow-[0_24px_60px_rgba(28,37,38,0.1)] border border-stone-100">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=85"
                alt="Signature Artisanal Platter"
                className="w-full h-full object-cover rounded-full"
              />

              {/* Floating Chef Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-3 sm:-left-6 top-10 bg-white/95 backdrop-blur-md border border-stone-200/80 rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6F7F2] text-[#109B7A] flex items-center justify-center">
                  <Flame size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1C2526]">Fresh Off the Flame</p>
                  <p className="text-[11px] text-[#636E72]">Prepared to order in 20m</p>
                </div>
              </motion.div>

              {/* Floating Accent Dish Thumbnail */}
              <div className="hidden sm:block absolute -right-4 bottom-8 w-24 h-24 rounded-full p-1.5 bg-white shadow-xl border border-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80"
                  alt="Spiced Bowl"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Signature / Trendy Dishes Section */}
      {signatureDishes.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-10 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]">
                Chef&apos;s <span className="text-[#E86A33]">Signature Dishes</span>
              </h2>
              <p className="text-sm text-[#636E72] mt-1.5">
                Guest favorites crafted fresh every morning in our kitchen.
              </p>
            </div>
            <button
              onClick={() => navigate({ to: '/public/Menu' })}
              className="cursor-pointer self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#E86A33] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#D45924] transition shadow-xs"
            >
              <span>View Full Menu</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {signatureDishes.map((dish) => (
              <motion.div
                key={dish.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl border border-stone-200/70 p-5 shadow-[0_8px_30px_rgba(28,37,38,0.04)] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F3F1EC] mb-4">
                    <img
                      src={dish.image_url}
                      alt={dish.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-xs px-3 py-1 text-[11px] font-bold text-[#1C2526] shadow-xs">
                      {dish.category}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-[#109B7A] px-3 py-1 text-xs font-bold text-white shadow-xs">
                      ₹{dish.price}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-lg font-serif font-bold text-[#1C2526] line-clamp-1">
                      {dish.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#636E72] shrink-0">
                      <Clock size={12} className="text-[#E86A33]" />
                      {dish.cook_time}m
                    </span>
                  </div>

                  <p className="text-xs text-[#636E72] leading-relaxed line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                <CartControls dishId={dish.id} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Circular Cuisine Category Strip ("Explore Our Kitchen") */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-10 py-14">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]">
              Explore Our Cuisines
            </h2>
            <p className="text-sm text-[#636E72] mt-2">
              Tap any regional kitchen below to browse authentic dishes prepared to order.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  navigate({
                    to: '/public/dishes/$menu',
                    params: { menu: cat.name },
                  })
                }
                className="cursor-pointer group flex flex-col items-center text-center p-4 rounded-3xl bg-white border border-stone-200/70 hover:border-[#E86A33]/40 shadow-[0_6px_24px_rgba(28,37,38,0.03)] transition-all"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1.5 bg-[#F3F1EC] group-hover:bg-[#FFF3EE] transition-colors mb-3.5 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="font-serif font-bold text-base text-[#1C2526] group-hover:text-[#E86A33] transition-colors">
                  {cat.name}
                </span>
                <span className="text-[11px] font-medium text-[#636E72] mt-0.5">
                  {cat.itemCount}
                </span>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* 4. Dark Slate Editorial Newsletter & Table Perk Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-10 py-10">
        <div className="relative rounded-[2.25rem] bg-[#1E2326] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-xl">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-5">
            <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#E86A33]">
              Chef&apos;s Table Club
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold leading-tight">
              Subscribe to our seasonal table &amp; enjoy 15% off
            </h2>
            <p className="text-sm text-stone-300 max-w-md leading-relaxed">
              Receive priority weekend reservations, tasting menu previews, and complimentary welcome drinks on your next visit.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5 max-w-md pt-2"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-full bg-white text-[#1C2526] placeholder:text-stone-400 px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E86A33]"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#E86A33] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D45924] transition shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 h-64 lg:h-full min-h-[280px] relative">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
              alt="Fresh Ingredients and Platter"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1E2326] via-[#1E2326]/30 to-transparent" />
          </div>
        </div>
      </section>
    </div>
  )
}
