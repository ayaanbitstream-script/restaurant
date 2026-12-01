import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { Mail, Sparkles } from 'lucide-react'
import { loginUser } from '@/api/auth'

export const Route = createFileRoute('/auth/login')({
  component: Login,
})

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

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const [popup, setPopup] = useState<{
    open: boolean
    type: 'success' | 'error'
    message: string
  }>({
    open: false,
    type: 'success',
    message: '',
  })

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) return

    setLoading(true)

    try {
      await loginUser({
        email,
      })

      setPopup({
        open: true,
        type: 'success',
        message: 'OTP sent successfully to your email.',
      })
    } catch (error) {
      let message = 'Something went wrong. Please try again.'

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

  const handlePopupAction = () => {
    if (popup.type === 'success') {
      navigate({
        to: '/auth/verifyOtp',
        search: {
          email,
        },
      })
    } else {
      setPopup({
        open: false,
        type: 'error',
        message: '',
      })
    }
  }

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* Login Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white w-full max-w-md rounded-3xl border border-stone-200/90 p-8 sm:p-11 text-[#1C2526] flex flex-col items-center text-center gap-5 shadow-[0_16px_45px_rgba(28,37,38,0.06)]"
      >
        <motion.span
          variants={childVariants}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EE] px-3.5 py-1 text-xs font-semibold text-[#E86A33]"
        >
          <Sparkles size={13} />
          <span>Member Sign In</span>
        </motion.span>

        <motion.h1
          variants={childVariants}
          className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]"
        >
          Welcome Back
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-sm leading-relaxed text-[#636E72]"
        >
          Enter your email to receive a secure one-time verification code.
        </motion.p>

        <form
          onSubmit={handleSendOtp}
          className="w-full flex flex-col gap-5 text-left mt-2"
        >
          <motion.div
            variants={childVariants}
            className="flex flex-col gap-1.5"
          >
            <label
              htmlFor="email"
              className="text-xs font-bold uppercase tracking-wider text-[#636E72] flex items-center gap-1.5"
            >
              <Mail size={13} className="text-[#E86A33]" />
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="rounded-2xl bg-[#FAF9F6] border border-stone-200 px-4 py-3 text-[#1C2526] placeholder:text-stone-400 focus:border-[#E86A33] focus:bg-white focus:outline-none transition-all text-sm"
            />
          </motion.div>

          <motion.button
            variants={childVariants}
            whileHover={{ scale: loading ? 1 : 1.01 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            type="submit"
            disabled={loading}
            className="mt-1 cursor-pointer rounded-full bg-[#E86A33] px-8 py-3.5 text-center text-white hover:bg-[#D45924] transition-all w-full text-sm font-semibold shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Sending OTP...' : 'Send Verification Code'}
          </motion.button>
        </form>

        <motion.p
          variants={childVariants}
          className="text-xs text-[#636E72] mt-1"
        >
          New to Saffron &amp; Salt?{' '}
          <button
            onClick={() => navigate({ to: '/auth/Register' })}
            className="font-semibold text-[#109B7A] underline cursor-pointer hover:text-[#0D8266] transition-colors"
          >
            Create an Account
          </button>
        </motion.p>
      </motion.div>

      {/* Custom Popup */}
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
              {popup.type === 'success' ? 'OTP Sent' : 'Login Failed'}
            </h2>

            <p className="mt-2.5 text-center text-sm leading-6 text-[#636E72]">
              {popup.message}
            </p>

            <button
              onClick={handlePopupAction}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#109B7A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D8266]"
            >
              {popup.type === 'success' ? 'Continue to Verification' : 'Close'}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
