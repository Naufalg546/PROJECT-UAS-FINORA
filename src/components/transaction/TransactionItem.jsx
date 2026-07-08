import {
  ArrowDownCircle,
  ArrowUpCircle,
  CalendarDays,
  Tag,
  Pencil,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function TransactionItem({
  transaction,
  onEdit,
  onDelete,
}) {
  const isIncome = transaction.type === "income";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      whileHover={{ y: -4 }}
      className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex items-center gap-5">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
            isIncome
              ? "bg-green-500/20"
              : "bg-red-500/20"
          }`}
        >
          {isIncome ? (
            <ArrowUpCircle
              size={28}
              className="text-green-400"
            />
          ) : (
            <ArrowDownCircle
              size={28}
              className="text-red-400"
            />
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            {transaction.note}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Tag size={14} />
              {transaction.category}
            </div>

            <div className="flex items-center gap-1">
              <CalendarDays size={14} />
              {transaction.date}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="text-right">
          <p
            className={`text-xl font-bold ${
              isIncome
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {isIncome ? "+" : "-"} Rp{" "}
            {Number(transaction.amount).toLocaleString(
              "id-ID"
            )}
          </p>

          <p className="text-sm capitalize text-gray-400">
            {transaction.type}
          </p>
        </div>

        <button
          onClick={() => onEdit(transaction)}
          className="rounded-xl bg-yellow-500/20 p-3 transition hover:bg-yellow-500"
        >
          <Pencil
            size={18}
            className="text-yellow-300"
          />
        </button>

        <button
          onClick={() => onDelete(transaction.id)}
          className="rounded-xl bg-red-500/20 p-3 transition hover:bg-red-500"
        >
          <Trash2
            size={18}
            className="text-red-300"
          />
        </button>
      </div>
    </motion.div>
  );
}