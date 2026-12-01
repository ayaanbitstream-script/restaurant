import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { registerUser } from '@/api/auth'

export const Route = createFileRoute('/auth/Register')({ component: Register })

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.08,
    },
  },
}

const childVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
}

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    dob: '',
  })

  const [popup, setPopup] = useState<{
    open: boolean
    type: 'success' | 'error'
    message: string
  }>({
    open: false,
    type: 'success',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({
    fullName: '',
    phone: '',
    email: '',
    dob: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target

    if (name === 'phone') {
      const phone = value.replace(/\D/g, '').slice(0, 10)
      setFormData((prev) => ({
        ...prev,
        phone,
      }))
      return
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const validateForm = () => {
    const newErrors = {
      fullName: '',
      phone: '',
      email: '',
      dob: '',
    }

    let valid = true

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
      valid = false
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Enter a valid full name'
      valid = false
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits'
      valid = false
    }

    if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Enter a valid email address'
      valid = false
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of birth is required'
      valid = false
    } else {
      const dob = new Date(formData.dob)
      const today = new Date()

      if (dob > today) {
        newErrors.dob = 'Date of birth cannot be in the future'
        valid = false
      }
    }

    setErrors(newErrors)
    return valid
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      await registerUser({
        name: formData.fullName,
        mobile: formData.phone,
        email: formData.email,
        dob: formData.dob,
      })

      setPopup({
        open: true,
        type: 'success',
        message: 'OTP sent successfully.',
      })

      setTimeout(() => {
        navigate({
          to: '/auth/verifyOtp',
          search: {
            email: formData.email,
          },
        })
      }, 1500)
    } catch (error) {
      let message = 'Something went wrong.'

      if (error instanceof Error) {
        message = error.message || message
      }

      setPopup({
        open: true,
        type: 'error',
        message,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white w-full max-w-2xl rounded-3xl border border-stone-200/90 p-8 sm:p-11 text-[#1C2526] flex flex-col items-center text-center gap-5 shadow-[0_16px_45px_rgba(28,37,38,0.06)]"
      >
        <motion.span
          variants={childVariants}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F2] px-3.5 py-1 text-xs font-semibold text-[#109B7A]"
        >
          <Sparkles size={13} />
          <span>Chef&apos;s Table Membership</span>
        </motion.span>

        <motion.h1 variants={childVariants} className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]">
          Join Saffron &amp; Salt
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-sm leading-relaxed text-[#636E72] max-w-lg"
        >
          Create your guest profile below. We will send a 6-digit verification code to your email.
        </motion.p>

        {/* Registration Form */}
        <form onSubmit={handleSendOtp} className="w-full flex flex-col gap-5 text-left mt-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Full Name */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Aarav Sharma"
                className="rounded-2xl bg-[#FAF9F6] border border-stone-200 px-4 py-3 text-[#1C2526] placeholder:text-stone-400 focus:border-[#E86A33] focus:bg-white focus:outline-none transition-all text-sm"
              />
              {errors.fullName && (
                <p className="text-red-600 text-xs mt-0.5">{errors.fullName}</p>
              )}
            </motion.div>

            {/* Phone Number */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]{10}"
                className="rounded-2xl bg-[#FAF9F6] border border-stone-200 px-4 py-3 text-[#1C2526] placeholder:text-stone-400 focus:border-[#E86A33] focus:bg-white focus:outline-none transition-all text-sm"
              />
              {errors.phone && (
                <p className="text-red-600 text-xs mt-0.5">{errors.phone}</p>
              )}
            </motion.div>

            {/* Email Address */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="rounded-2xl bg-[#FAF9F6] border border-stone-200 px-4 py-3 text-[#1C2526] placeholder:text-stone-400 focus:border-[#E86A33] focus:bg-white focus:outline-none transition-all text-sm"
              />
              {errors.email && (
                <p className="text-red-600 text-xs mt-0.5">{errors.email}</p>
              )}
            </motion.div>

            {/* Date of Birth */}
            <motion.div variants={childVariants} className="flex flex-col gap-1.5">
              <label htmlFor="dob" className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                Date of Birth
              </label>
              <input
                type="date"
                id="dob"
                name="dob"
                required
                value={formData.dob}
                onChange={handleChange}
                className="rounded-2xl bg-[#FAF9F6] border border-stone-200 px-4 py-3 text-[#1C2526] focus:border-[#E86A33] focus:bg-white focus:outline-none transition-all text-sm"
              />
              {errors.dob && (
                <p className="text-red-600 text-xs mt-0.5">{errors.dob}</p>
              )}
            </motion.div>
          </div>

          <motion.button
            variants={childVariants}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            type="submit"
            disabled={loading}
            className="mt-2 w-full cursor-pointer rounded-full bg-[#109B7A] px-8 py-3.5 text-center text-white text-sm font-semibold shadow-sm transition-all hover:bg-[#0D8266] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Get Verification Code'}
          </motion.button>
        </form>

        <motion.p variants={childVariants} className="text-xs text-[#636E72] mt-1">
          Already have an account?{' '}
          <button
            onClick={() => navigate({ to: '/auth/login' })}
            className="font-semibold text-[#E86A33] underline cursor-pointer hover:text-[#D45924] transition-colors"
          >
            Sign In
          </button>
        </motion.p>
      </motion.div>

      {popup.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2526]/45 backdrop-blur-xs px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-7 shadow-2xl"
          >
            <div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-bold ${
                popup.type === 'success'
                  ? 'bg-[#E6F7F2] text-[#109B7A]'
                  : 'bg-red-50 text-red-600'
              }`}
            >
              {popup.type === 'success' ? '✓' : '✕'}
            </div>

            <h2 className="text-center text-2xl font-serif font-bold text-[#1C2526]">
              {popup.type === 'success'
                ? 'Registration Successful'
                : 'Registration Failed'}
            </h2>

            <p className="mt-2.5 text-center text-sm leading-6 text-[#636E72]">
              {popup.message}
            </p>

            <button
              onClick={() => {
                if (popup.type === 'success') {
                  navigate({
                    to: '/auth/verifyOtp',
                    search: {
                      email: formData.email,
                    },
                  })
                } else {
                  setPopup({
                    open: false,
                    type: 'error',
                    message: '',
                  })
                }
              }}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#109B7A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D8266]"
            >
              {popup.type === 'success' ? 'Continue' : 'Close'}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
