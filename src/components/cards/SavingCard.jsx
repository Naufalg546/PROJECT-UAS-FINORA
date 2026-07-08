import { PiggyBank, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function SavingCard({
  income = 0,
  expense = 0,
}) {
  const saving = income - expense;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div className="rounded-2xl bg-violet-500/20 p-4">
          <PiggyBank
            size={28}
            className="text-violet-400"
          />
        </div>

        <TrendingUp className="text-violet-400" />
      </div>

      <p className="mt-8 text-gray-400">
        Saving
      </p>

      <h3 className="mt-2 text-3xl font-bold">
        Rp {saving.toLocaleString("id-ID")}
      </h3>

      <p className="mt-3 text-violet-400">
        Keep growing your savings 🚀
      </p>
    </motion.div>
  );
}