import { AnimatePresence } from "framer-motion";
import TransactionItem from "./TransactionItem";
import { ReceiptText } from "lucide-react";

export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
}) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/5 py-20 backdrop-blur-xl">
        <ReceiptText
          size={70}
          className="text-violet-400"
        />

        <h2 className="mt-6 text-2xl font-bold">
          No Transactions Found
        </h2>

        <p className="mt-2 text-center text-gray-400">
          Start adding your first income or expense
          transaction.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <AnimatePresence>
        {transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}