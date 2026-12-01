import { FaTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa'
import { motion, type Variants } from 'framer-motion'
import { Link } from '@tanstack/react-router'
import { MapPin, Clock, PhoneCall } from 'lucide-react'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const year = new Date().getFullYear()

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    },
  }

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
      className="mt-20 border-t border-stone-200/80 bg-[#F3F1EC] text-[#1C2526]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 gap-10 md:grid-cols-4">
        {/* Brand Column */}
        <motion.div variants={itemVariants} className="space-y-4">
          <BrandLogo size="md" />
          <p className="text-sm text-[#636E72] leading-relaxed">
            Seasonal ingredients, artisanal preparation, and vibrant global flavors crafted fresh for every table.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h4 className="font-serif font-bold text-base text-[#1C2526]">Explore</h4>
          <ul className="space-y-2 text-sm text-[#636E72]">
            <li>
              <Link to="/public/Menu" className="hover:text-[#E86A33] transition-colors">
                Culinary Menu
              </Link>
            </li>
            <li>
              <Link to="/public/BookATable" className="hover:text-[#E86A33] transition-colors">
                Table Reservations
              </Link>
            </li>
            <li>
              <Link to="/public/About" className="hover:text-[#E86A33] transition-colors">
                Our Kitchen Story
              </Link>
            </li>
            <li>
              <Link to="/public/Cart" className="hover:text-[#E86A33] transition-colors">
                Order Bag
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Hours & Location */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h4 className="font-serif font-bold text-base text-[#1C2526]">Visit &amp; Hours</h4>
          <div className="space-y-2.5 text-sm text-[#636E72]">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="text-[#E86A33] shrink-0 mt-0.5" />
              <span>Kashipur, Uttarakhand, India 244713</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock size={16} className="text-[#109B7A] shrink-0 mt-0.5" />
              <span>Mon–Fri: 11am – 10pm<br />Sat–Sun: 11am – 12am</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneCall size={16} className="text-[#E86A33] shrink-0" />
              <span>+91 (5947) 270-410</span>
            </p>
          </div>
        </motion.div>

        {/* Socials */}
        <motion.div variants={itemVariants} className="space-y-3">
          <h4 className="font-serif font-bold text-base text-[#1C2526]">Stay Connected</h4>
          <p className="text-sm text-[#636E72]">
            Follow our seasonal specials and chef tasting notes.
          </p>
          <div className="flex items-center gap-3 pt-1">
            {[
              { href: "https://twitter.com", icon: FaTwitter, label: "Twitter" },
              { href: "https://facebook.com", icon: FaFacebookF, label: "Facebook" },
              { href: "https://instagram.com", icon: FaInstagram, label: "Instagram" },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-[#1C2526] hover:bg-[#E86A33] hover:text-white hover:border-[#E86A33] shadow-xs transition-colors"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="border-t border-stone-200/80 py-5 px-6 text-center text-xs text-[#636E72]">
        <p className="m-0">&copy; {year} Saffron &amp; Salt Kitchen. All Rights Reserved.</p>
      </div>
    </motion.footer>
  )
}
