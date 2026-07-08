import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Modal({
  open,
  title,
  children,
  onClose,
  width = "max-w-2xl",
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-5 backdrop-blur-md"
        >
          <motion.div
            initial={{
              scale: .85,
              opacity: 0,
              y: 40,
            }}
            animate={{
              scale: 1,
              opacity: 1,
              y: 0,
            }}
            exit={{
              scale: .85,
              opacity: 0,
              y: 40,
            }}
            transition={{
              duration: .25,
            }}
            className={`w-full ${width} rounded-3xl border border-white/10 bg-[#111118] shadow-2xl`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-8 py-6">

              <h2 className="text-2xl font-bold">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="rounded-xl bg-white/5 p-2 transition hover:bg-red-500"
              >
                <X size={20} />
              </button>

            </div>

            <div className="p-8">
              {children}
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}