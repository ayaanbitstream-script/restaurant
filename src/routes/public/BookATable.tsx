import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Calendar, Clock, Users, Sparkles, Search, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { reserveTable, searchAvailableTables } from "@/api/table";
import type { RestaurantTable } from "@/types/table";

export const Route = createFileRoute("/public/BookATable")({
  component: BookATable,
});

const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const gridVariants: Variants = {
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

function BookATable() {
  useEffect(() => {
    document.title = "Table Reservations | Saffron & Salt";
  }, []);

  const [guests, setGuests] = useState(2);
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const [tableType, setTableType] = useState<"Silver" | "Gold" | "VIP">("Silver");
  const [durationMinutes, setDurationMinutes] = useState(120);

  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!reservationDate) {
      toast.error("Please select a date");
      return;
    }

    if (!reservationTime) {
      toast.error("Please select a time");
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);

      const response = await searchAvailableTables({
        reservationDate,
        reservationTime,
        guests,
        tableType,
        durationMinutes,
      });

      setTables(response.data);
    } catch (error: any) {
      if (error?.response?.status === 401) {
        toast.error("Please login to continue");
        return;
      }
      setTables([]);
      toast.error("Failed to fetch available tables");
    } finally {
      setLoading(false);
    }
  };

  const handleReserve = async (table: RestaurantTable) => {
    try {
      const res = await reserveTable(table, {
        reservationDate,
        reservationTime,
        guests,
        tableType,
        durationMinutes,
      });
      if (res.success) {
        toast.success(res.message);
        setTables((prev) => prev.filter((t) => t.id !== table.id));
      }
    } catch {
      toast.error("Failed to reserve table");
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#1C2526]">
      {/* Search Header Banner */}
      <section className="bg-gradient-to-b from-[#FFF3EE]/70 to-[#FAF9F6] border-b border-stone-200/80 px-5 sm:px-10 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-4 py-1.5 text-xs font-semibold text-[#109B7A] shadow-2xs mb-4">
              <Sparkles size={14} />
              <span>Instant Table Confirmation</span>
            </span>

            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1C2526] mb-3">
              Reserve Your <span className="text-[#E86A33]">Table</span>
            </h1>

            <p className="text-sm sm:text-base text-[#636E72]">
              Select your party size, date, dining tier, and duration to view open tables in real time.
            </p>
          </motion.div>

          {/* Elevated Booking Bar Card */}
          <motion.div
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-7 shadow-[0_14px_40px_rgba(28,37,38,0.06)]"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 items-end">
              {/* Guests */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#636E72] flex items-center gap-1.5">
                  <Users size={13} className="text-[#E86A33]" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                  className="w-full rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#1C2526] transition focus:border-[#E86A33] focus:bg-white focus:outline-none"
                >
                  <option value={2}>2 Guests</option>
                  <option value={4}>4 Guests</option>
                  <option value={6}>6 Guests</option>
                  <option value={8}>8 Guests</option>
                </select>
              </div>

              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#636E72] flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#E86A33]" />
                  Date
                </label>
                <input
                  type="date"
                  value={reservationDate}
                  onChange={(event) => setReservationDate(event.target.value)}
                  className="w-full rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#1C2526] transition focus:border-[#E86A33] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Time */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#636E72] flex items-center gap-1.5">
                  <Clock size={13} className="text-[#E86A33]" />
                  Time
                </label>
                <input
                  type="time"
                  value={reservationTime}
                  onChange={(event) => setReservationTime(event.target.value)}
                  className="w-full rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#1C2526] transition focus:border-[#E86A33] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Table Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                  Dining Tier
                </label>
                <select
                  value={tableType}
                  onChange={(event) =>
                    setTableType(event.target.value as "Silver" | "Gold" | "VIP")
                  }
                  className="w-full rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#1C2526] transition focus:border-[#E86A33] focus:bg-white focus:outline-none"
                >
                  <option value="Silver">Silver Lounge</option>
                  <option value="Gold">Gold Atrium</option>
                  <option value="VIP">VIP Chef&apos;s Room</option>
                </select>
              </div>

              {/* Duration */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-[#636E72]">
                  Duration
                </label>
                <select
                  value={durationMinutes}
                  onChange={(event) => setDurationMinutes(Number(event.target.value))}
                  className="w-full rounded-2xl border border-stone-200 bg-[#FAF9F6] px-4 py-3 text-sm font-semibold text-[#1C2526] transition focus:border-[#E86A33] focus:bg-white focus:outline-none"
                >
                  <option value={60}>1 Hour</option>
                  <option value={90}>1.5 Hours</option>
                  <option value={120}>2 Hours</option>
                </select>
              </div>

              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSearch}
                disabled={loading}
                className="w-full cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E86A33] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D45924] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Search size={16} />
                <span>{loading ? "Checking..." : "Find Table"}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Available Tables Section */}
      <section className="mx-auto max-w-6xl px-5 sm:px-10 py-14">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C2526]">
              Available Tables
            </h2>
            {hasSearched && !loading && (
              <p className="mt-1 text-sm text-[#636E72]">
                {tables.length > 0
                  ? `Showing ${tables.length} open table${tables.length > 1 ? "s" : ""} matching your preferences`
                  : "No tables available for your selected slot."}
              </p>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-xs"
            >
              <p className="text-[#636E72] font-medium animate-pulse">
                Checking dining room availability...
              </p>
            </motion.div>
          )}

          {!loading && !hasSearched && (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-dashed border-stone-300 bg-white/70 p-12 text-center"
            >
              <p className="text-[#636E72] text-sm sm:text-base">
                Choose your date, time, and seating tier above to explore available tables.
              </p>
            </motion.div>
          )}

          {!loading && hasSearched && tables.length === 0 && (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-xs"
            >
              <h3 className="text-xl font-serif font-bold text-[#1C2526]">
                No open tables for this slot
              </h3>
              <p className="mt-2 text-sm text-[#636E72]">
                Try adjusting your time, party size, or dining tier above.
              </p>
            </motion.div>
          )}

          {!loading && tables.length > 0 && (
            <motion.div
              key="tables-grid"
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              {tables.map((table) => (
                <motion.div
                  key={table.id}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-[0_8px_28px_rgba(28,37,38,0.04)] hover:shadow-[0_16px_38px_rgba(28,37,38,0.09)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F1EC]">
                      <img
                        src={table.image}
                        alt={`Table ${table.table_number}`}
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-1 text-xs font-bold text-[#1C2526] shadow-xs">
                        {table.type} Tier
                      </span>
                      <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-[#109B7A] px-3 py-1 text-xs font-bold text-white shadow-xs">
                        <CheckCircle2 size={12} />
                        Open
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-serif font-bold text-[#1C2526]">
                        Table #{table.table_number}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#636E72]">
                        Comfortable seating for up to{" "}
                        <span className="font-bold text-[#1C2526]">
                          {table.seats} {table.seats > 1 ? "Guests" : "Guest"}
                        </span>
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleReserve(table)}
                        className="mt-6 w-full cursor-pointer rounded-full bg-[#109B7A] py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0D8266]"
                      >
                        Confirm Reservation
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
