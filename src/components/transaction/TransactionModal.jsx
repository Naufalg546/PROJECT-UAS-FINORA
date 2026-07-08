// src/components/transaction/TransactionModal.jsx

import { AnimatePresence, motion } from "framer-motion";
import TransactionForm from "./TransactionForm";

export default function TransactionModal({
  open,
  onClose,
  onSubmit,
  editData,
}) {
  return (
    <AnimatePresence>

      {open && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: .2 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
              scale: .95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: .95,
            }}
            transition={{
              duration: .25,
            }}
            onClick={(e)=>e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-[#111118] shadow-2xl"
          >

            <div className="border-b border-white/10 px-6 py-5">

              <h2 className="text-2xl font-bold">
                Tambah Transaksi
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Masukkan data transaksi baru.
              </p>

            </div>

            <div className="p-6">

              <TransactionForm
                open={open}
                onClose={onClose}
                onSubmit={onSubmit}
                editData={editData}
              />

            </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}