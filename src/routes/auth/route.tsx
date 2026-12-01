import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import BrandLogo from '@/components/BrandLogo'

export const Route = createFileRoute('/auth')({
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#FAF9F6] text-[#1C2526] px-5 py-6">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/public"
          className="group inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-4 py-2 text-xs font-semibold text-[#636E72] shadow-2xs transition-all hover:border-[#E86A33] hover:text-[#E86A33]"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span>
          <span>Back to Kitchen</span>
        </Link>

        <Link to="/public">
          <BrandLogo size="sm" />
        </Link>
      </div>

      {/* Centered Auth Card Container */}
      <main className="w-full flex justify-center my-auto py-8">
        <Outlet />
      </main>

      <div className="text-center text-xs text-[#636E72]">
        Saffron &amp; Salt Artisanal Dining • Secure OTP Access
      </div>
    </div>
  )
}
