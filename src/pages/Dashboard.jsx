import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, PiggyBank } from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import TransactionModal from "../components/transaction/TransactionModal";
import MonthlyExpense from "../components/cards/MonthlyExpense";

export default function Dashboard({
  transactions = [],
  finance = {},
  addTransaction,
  darkMode,
  setDarkMode,
  clearTransactions,
  notifications,
  unreadCount,
  markAllNotificationsRead,
}) {
  const [openModal, setOpenModal] = useState(false);

  const bgPage = darkMode ? "bg-[#09090B] text-white" : "bg-gray-50 text-gray-900";
  const border = darkMode ? "border-white/10" : "border-gray-200";
  const cardBg = darkMode ? "bg-white/5" : "bg-white shadow-sm";
  const textMuted = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className={`min-h-screen ${bgPage}`}>
      <main className="mx-auto min-h-screen max-w-7xl space-y-8 p-8">
        <Navbar
          onAdd={() => setOpenModal(true)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          clearTransactions={clearTransactions}
          notifications={notifications}
          unreadCount={unreadCount}
          markAllNotificationsRead={markAllNotificationsRead}
        />

        <TransactionModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          onSubmit={addTransaction}
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <section>
            <h1 className="text-4xl font-bold">Dashboard</h1>
            <p className={`mt-2 ${textMuted}`}>
              Kelola seluruh transaksi keuanganmu dengan mudah.
            </p>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            <motion.div
              whileHover={{ y: -6 }}
              className={`rounded-3xl border ${border} ${cardBg} p-6`}
            >
              <div className="w-fit rounded-2xl bg-green-500/20 p-4">
                <ArrowDownRight size={28} className="text-green-400" />
              </div>
              <p className={`mt-8 ${textMuted}`}>Total Income</p>
              <h3 className="mt-2 text-3xl font-bold text-green-400">
                Rp {finance.income?.toLocaleString("id-ID") ?? 0}
              </h3>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className={`rounded-3xl border ${border} ${cardBg} p-6`}
            >
              <div className="w-fit rounded-2xl bg-red-500/20 p-4">
                <ArrowUpRight size={28} className="text-red-400" />
              </div>
              <p className={`mt-8 ${textMuted}`}>Total Expense</p>
              <h3 className="mt-2 text-3xl font-bold text-red-400">
                Rp {finance.expense?.toLocaleString("id-ID") ?? 0}
              </h3>
            </motion.div>

            <motion.div
              whileHover={{ y: -6 }}
              className={`rounded-3xl border ${border} ${cardBg} p-6`}
            >
              <div className="w-fit rounded-2xl bg-violet-500/20 p-4">
                <PiggyBank size={28} className="text-violet-400" />
              </div>
              <p className={`mt-8 ${textMuted}`}>Total Saving</p>
              <h3 className="mt-2 text-3xl font-bold text-violet-400">
                Rp {finance.saving?.toLocaleString("id-ID") ?? 0}
              </h3>
            </motion.div>
          </section>

          <MonthlyExpense transactions={transactions} darkMode={darkMode} />

          <Footer darkMode={darkMode} />
        </motion.div>
      </main>
    </div>
  );
}