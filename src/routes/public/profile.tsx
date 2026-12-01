import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User, Mail, Phone, CalendarDays, LogOut, ShieldCheck } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { logout } from "@/api/auth";
import { AnimatePresence, motion } from "framer-motion";

export const Route = createFileRoute("/public/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    document.title = "My Account | Saffron & Salt";
  }, []);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate({
        to: "/auth/login",
        replace: true,
      });
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-[75vh] bg-[#FAF9F6] text-[#636E72] flex items-center justify-center">
        <div className="animate-pulse font-medium">Loading your profile...</div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const formatDate = (date: string | undefined) => {
    if (!date) return "Not provided";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      const response = await logout();
      if (response.success) {
        navigate({
          to: "/auth/login",
        });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-[80vh] bg-[#FAF9F6] text-[#1C2526] px-5 sm:px-10 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F2] px-3.5 py-1 text-xs font-semibold text-[#109B7A] mb-3">
            <ShieldCheck size={14} />
            <span>Verified Member</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C2526]">
            Guest Profile
          </h1>
          <p className="text-[#636E72] text-sm mt-1">
            Manage your personal dining details and account session.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-[0_12px_36px_rgba(28,37,38,0.05)]">
          {/* Top Banner & Avatar */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#FFF3EE] via-[#FAF9F6] to-[#E6F7F2] border-b border-stone-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#E86A33] text-white flex items-center justify-center shadow-md shrink-0">
                <User size={34} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1C2526]">
                  {user.name}
                </h2>
                <p className="text-sm text-[#636E72] mt-0.5">{user.email}</p>
              </div>
            </div>

            <button
              onClick={() => setShowLogoutModal(true)}
              disabled={loggingOut}
              className="self-start sm:self-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-red-200 text-sm font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50 cursor-pointer shadow-2xs"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Information Grid */}
          <div className="p-6 sm:p-8">
            <h3 className="text-base font-serif font-bold text-[#1C2526] mb-5">
              Personal Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FAF9F6] border border-stone-200/70 rounded-2xl p-4">
                <div className="flex items-center gap-2.5 mb-1.5 text-[#636E72]">
                  <User size={16} className="text-[#E86A33]" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Full Name</span>
                </div>
                <p className="font-semibold text-[#1C2526]">
                  {user.name || "Not provided"}
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-stone-200/70 rounded-2xl p-4">
                <div className="flex items-center gap-2.5 mb-1.5 text-[#636E72]">
                  <Mail size={16} className="text-[#E86A33]" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Email Address</span>
                </div>
                <p className="font-semibold text-[#1C2526] break-all">
                  {user.email}
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-stone-200/70 rounded-2xl p-4">
                <div className="flex items-center gap-2.5 mb-1.5 text-[#636E72]">
                  <Phone size={16} className="text-[#109B7A]" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Mobile Number</span>
                </div>
                <p className="font-semibold text-[#1C2526]">
                  {user.mobile || "Not provided"}
                </p>
              </div>

              <div className="bg-[#FAF9F6] border border-stone-200/70 rounded-2xl p-4">
                <div className="flex items-center gap-2.5 mb-1.5 text-[#636E72]">
                  <CalendarDays size={16} className="text-[#109B7A]" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Date of Birth</span>
                </div>
                <p className="font-semibold text-[#1C2526]">
                  {formatDate(user.dob)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-[#1C2526]/45 backdrop-blur-xs"
              onClick={() => setShowLogoutModal(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-7 shadow-2xl">
                <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-600">
                  <LogOut size={26} />
                </div>

                <h2 className="text-2xl font-serif font-bold text-center text-[#1C2526]">
                  Sign Out?
                </h2>

                <p className="mt-2 text-center text-sm text-[#636E72]">
                  Are you sure you want to sign out of your Saffron &amp; Salt account?
                </p>

                <div className="mt-7 flex gap-3">
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="flex-1 rounded-full border border-stone-200 py-3 text-sm font-semibold text-[#1C2526] hover:bg-stone-50 transition cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={async () => {
                      setShowLogoutModal(false);
                      await handleLogout();
                    }}
                    disabled={loggingOut}
                    className="flex-1 rounded-full bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700 transition disabled:opacity-50 cursor-pointer"
                  >
                    {loggingOut ? "Signing out..." : "Sign Out"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
