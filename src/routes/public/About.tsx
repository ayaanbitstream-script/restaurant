import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'
import { Sparkles, Leaf, Flame, HeartHandshake, ArrowRight } from 'lucide-react'
import BrandLogo from '@/components/BrandLogo'

export const Route = createFileRoute('/public/About')({
  component: About,
})

const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
}

const imageScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
}

function About() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Our Story | Saffron & Salt'
  }, [])

  return (
    <main className="w-full bg-[#FAF9F6] text-[#1C2526]">
      {/* Editorial Hero Section */}
      <section className="relative px-5 sm:px-10 pt-16 pb-20 border-b border-stone-200/80 bg-gradient-to-b from-[#FFF3EE]/60 to-[#FAF9F6]">
        <motion.div
          variants={fadeInVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-4 py-1.5 text-xs font-semibold text-[#E86A33] shadow-2xs">
            <Sparkles size={14} />
            <span>Est. 2026 • Culinary Journal</span>
          </span>

          <BrandLogo size="lg" />

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1C2526] leading-tight">
            Crafted with Passion, <span className="text-[#E86A33]">Served with Warmth.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#636E72] leading-relaxed max-w-2xl">
            From morning spice roasting to hand-rolled pasta and slow-simmered broths, every plate tells a story of local growers and timeless culinary craft.
          </p>
        </motion.div>
      </section>

      {/* Three Pillars Row */}
      <section className="max-w-7xl mx-auto px-5 sm:px-10 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Leaf,
              title: 'Farm-Direct Harvest',
              desc: 'Daily produce sourced from regional organic farms within 60 kilometers of our kitchen.',
              accent: 'bg-[#E6F7F2] text-[#109B7A]',
            },
            {
              icon: Flame,
              title: 'Small-Batch Roasting',
              desc: 'Whole spices toasted and stone-ground every morning for vibrant aroma and depth.',
              accent: 'bg-[#FFF3EE] text-[#E86A33]',
            },
            {
              icon: HeartHandshake,
              title: 'Unhurried Hospitality',
              desc: 'A sunlit dining room built for lingering conversations, shared platters, and celebration.',
              accent: 'bg-[#F3F1EC] text-[#1C2526]',
            },
          ].map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className="bg-white rounded-3xl border border-stone-200/80 p-7 shadow-[0_10px_30px_rgba(28,37,38,0.05)]"
            >
              <div className={`w-12 h-12 rounded-2xl ${accent} flex items-center justify-center mb-4`}>
                <Icon size={22} />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1C2526] mb-2">{title}</h3>
              <p className="text-sm text-[#636E72] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="px-5 sm:px-10 py-20 text-center flex flex-col items-center max-w-3xl mx-auto"
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#109B7A] mb-3">
          Chapter One
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-[#1C2526]">
          Our Culinary Story
        </h2>
        <p className="text-base sm:text-lg leading-relaxed text-[#636E72] max-w-2xl">
          Our journey began in a sunlit neighborhood kitchen driven by a simple belief: memorable meals start with honest ingredients. We unite regional Indian spice craft with beloved Asian, Mediterranean, and Latin classics—preserving heritage techniques while embracing contemporary plating.
        </p>
      </motion.section>

      {/* Full-width Editorial Image Band */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-7xl mx-auto px-5 sm:px-10"
      >
        <div className="w-full h-[38vh] sm:h-[54vh] rounded-[2.25rem] overflow-hidden relative group shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=85"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            alt="Artisanal dining table spread"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C2526]/40 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Kitchen Section */}
      <motion.section
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="px-5 sm:px-10 py-20 text-center flex flex-col items-center max-w-3xl mx-auto"
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E86A33] mb-3">
          Chapter Two
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-[#1C2526]">
          Inside the Kitchen
        </h2>
        <p className="text-base sm:text-lg leading-relaxed text-[#636E72] max-w-2xl">
          Precision, patience, and vibrant seasonal color define our daily rhythm. Every plate leaving the pass is a curated balance of texture, aroma, and warmth—designed to make your table feel like home.
        </p>
      </motion.section>

      {/* Split Image Layout */}
      <motion.div
        variants={imageScaleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-7xl mx-auto px-5 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="h-72 sm:h-[420px] overflow-hidden relative group rounded-3xl shadow-md">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            alt="Chef plating dish"
          />
        </div>

        <div className="h-72 sm:h-[420px] overflow-hidden relative group rounded-3xl shadow-md">
          <img
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1000&q=85"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            alt="Fresh seasonal salad bowl"
          />
        </div>
      </motion.div>

      {/* Callout Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-10 pt-20 pb-6">
        <div className="rounded-[2.25rem] bg-[#1E2326] text-white p-10 sm:p-14 text-center flex flex-col items-center space-y-5 shadow-xl">
          <h3 className="text-3xl sm:text-4xl font-serif font-bold">
            Ready to experience Saffron &amp; Salt?
          </h3>
          <p className="text-sm sm:text-base text-stone-300 max-w-lg">
            Reserve a sunlit corner table or explore our seasonal menu for doorstep delivery.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button
              onClick={() => navigate({ to: '/public/BookATable' })}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#E86A33] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D45924] transition"
            >
              <span>Reserve a Table</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate({ to: '/public/Menu' })}
              className="cursor-pointer rounded-full bg-white/10 hover:bg-white/20 px-7 py-3.5 text-sm font-semibold text-white transition"
            >
              Explore Menu
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
