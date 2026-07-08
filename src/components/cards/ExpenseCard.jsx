import { ArrowUpRight, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";

export default function ExpenseCard({
  expense = 5750000,
  growth = 3.2,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/20">
          <ArrowUpRight
            size={30}
            className="text-red-400"
          />
        </div>

        <TrendingDown
          className="text-red-400"
          size={22}
        />
      </div>

      <p className="mt-8 text-gray-400">
        Total Expense
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        Rp {expense.toLocaleString("id-ID")}
      </h2>

      <div className="mt-5 flex items-center justify-between">
        <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm font-semibold text-red-300">
          +{growth}%
        </span>

        <span className="text-sm text-gray-400">
          This Month
        </span>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "46%" }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-red-400 to-rose-500"
        />
      </div>

      <p className="mt-3 text-sm text-gray-400">
        Spending remains under control this month.
      </p>
    </motion.div>
  );
}