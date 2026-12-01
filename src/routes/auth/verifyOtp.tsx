import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { KeyRound } from 'lucide-react'
import { verifyOtp } from '@/api/auth'

type VerifyOtpSearch = {
  email: string
}

export const Route = createFileRoute('/auth/verifyOtp')({
  component: VerifyOtp,

  validateSearch: (search: Record<string, unknown>): VerifyOtpSearch => {
    return {
      email: (search.email as string) || '',
    }
  },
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
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
}

function maskEmail(email: string) {
  if (!email || !email.includes('@')) return email

  const [name, domain] = email.split('@')

  if (name.length <= 2) {
    return `${name[0]}*@${domain}`
  }

  const maskedName = `${name[0]}${'*'.repeat(
    name.length - 2
  )}${name[name.length - 1]}`

  return `${maskedName}@${domain}`
}

function VerifyOtp() {
  const navigate = useNavigate()
  const { email } = Route.useSearch()

  const [otpDigits, setOtpDigits] = useState<string[]>(Array(6).fill(''))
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

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const newDigits = [...otpDigits]
    newDigits[index] = value.slice(-1)
    setOtpDigits(newDigits)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()

    const pastedData = e.clipboardData
      .getData('text')
      .trim()
      .slice(0, 6)

    if (!/^\d+$/.test(pastedData)) return

    const digits = pastedData.split('')
    const newDigits = [...otpDigits]

    digits.forEach((digit, i) => {
      if (i < 6) {
        newDigits[i] = digit
      }
    })

    setOtpDigits(newDigits)

    const targetIndex = Math.min(digits.length, 5)
    inputRefs.current[targetIndex]?.focus()
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()

    const fullOtp = otpDigits.join('')
    if (fullOtp.length !== 6) return

    try {
      setLoading(true)

      const response = await verifyOtp({
        email,
        otp: fullOtp,
      })

      if (!response.success) {
        setPopup({
          open: true,
          type: 'error',
          message: response.message || 'Invalid OTP.',
        })
        return
      }

      setPopup({
        open: true,
        type: 'success',
        message: 'Your OTP has been verified successfully.',
      })
    } catch (error) {
      console.error(error)

      let message = 'OTP verification failed. Please try again.'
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
        to: '/public/Menu',
      })
    } else {
      setPopup({
        open: false,
        type: 'error',
        message: '',
      })
    }
  }

  const isComplete = otpDigits.join('').length === 6

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* OTP Card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white w-full max-w-md rounded-3xl border border-stone-200/90 p-8 sm:p-11 text-[#1C2526] flex flex-col items-center text-center gap-5 shadow-[0_16px_45px_rgba(28,37,38,0.06)]"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#FFF3EE] text-[#E86A33] flex items-center justify-center">
          <KeyRound size={26} />
        </div>

        <motion.h1
          variants={childVariants}
          className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]"
        >
          Verify Your Email
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-sm leading-relaxed text-[#636E72]"
        >
          We sent a 6-digit code to{' '}
          <span className="font-mono text-[#1C2526] font-bold">
            {maskEmail(email || '')}
          </span>
        </motion.p>

        <form
          onSubmit={handleVerify}
          className="w-full flex flex-col gap-6 text-left mt-1"
        >
          {/* Verification Code */}
          <motion.div variants={childVariants} className="flex flex-col gap-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[#636E72] text-center">
              Enter 6-Digit Code
            </label>

            <div
              className="flex items-center justify-between gap-2 my-1"
              onPaste={handlePaste}
            >
              {otpDigits.map((digit, idx) => (
                <motion.input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el
                  }}
                  whileFocus={{ scale: 1.05 }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  disabled={loading}
                  className="w-11 h-13 sm:w-12 sm:h-14 rounded-2xl bg-[#FAF9F6] border border-stone-200 text-center font-mono text-xl font-bold text-[#1C2526] focus:outline-none focus:border-[#E86A33] focus:bg-white focus:ring-2 focus:ring-[#E86A33]/20 transition-all disabled:opacity-50"
                />
              ))}
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div variants={childVariants} className="flex flex-col gap-3">
            <motion.button
              whileHover={isComplete && !loading ? { scale: 1.01 } : {}}
              whileTap={isComplete && !loading ? { scale: 0.98 } : {}}
              type="submit"
              disabled={!isComplete || loading}
              className="cursor-pointer rounded-full bg-[#E86A33] px-8 py-3.5 text-center text-white hover:bg-[#D45924] disabled:opacity-40 disabled:cursor-not-allowed transition-all w-full text-sm font-semibold shadow-sm"
            >
              {loading ? 'Verifying...' : 'Verify & Sign In'}
            </motion.button>

            <button
              type="button"
              onClick={() => window.history.back()}
              disabled={loading}
              className="text-xs font-semibold text-[#636E72] underline hover:text-[#1C2526] transition-colors text-center cursor-pointer disabled:opacity-50"
            >
              Use a different email
            </button>
          </motion.div>
        </form>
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
              {popup.type === 'success'
                ? 'Verification Successful'
                : 'Verification Failed'}
            </h2>

            <p className="mt-2.5 text-center text-sm leading-6 text-[#636E72]">
              {popup.message}
            </p>

            <button
              onClick={handlePopupAction}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#109B7A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D8266]"
            >
              {popup.type === 'success' ? 'Explore Menu' : 'Close'}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
