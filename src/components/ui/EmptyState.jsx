import { WalletCards } from "lucide-react";
import { motion } from "framer-motion";

export default function EmptyState({
  title = "No Data Found",
  description = "There is no transaction available yet.",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-violet-500/30 bg-white/5 px-8 py-16 backdrop-blur-xl"
    >
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-600/20 to-indigo-600/20">

        <WalletCards
          size={50}
          className="text-violet-400"
        />

      </div>

      <h2 className="mt-8 text-3xl font-bold">
        {title}
      </h2>

      <p className="mt-3 max-w-md text-center leading-7 text-gray-400">
        {description}
      </p>
    </motion.div>
  );
}