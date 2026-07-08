import { ArrowDownRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function IncomeCard({
  income = 18500000,
  growth = 8.4,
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
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/20">
          <ArrowDownRight
            size={30}
            className="text-green-400"
          />
        </div>

        <TrendingUp
          className="text-green-400"
          size={22}
        />
      </div>

      <p className="mt-8 text-gray-400">
        Total Income
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        Rp {income.toLocaleString("id-ID")}
      </h2>

      <div className="mt-5 flex items-center justify-between">
        <span className="rounded-full bg-green-500/20 px-3 py-1 text-sm font-semibold text-green-300">
          +{growth}%
        </span>

        <span className="text-sm text-gray-400">
          This Month
        </span>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "82%" }}
          transition={{ duration: 1 }}
          className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
        />

      </div>

      <p className="mt-3 text-sm text-gray-400">
        Great! Your income increased compared to last month.
      </p>
    </motion.div>
  );
}