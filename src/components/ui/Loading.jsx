import { motion } from "framer-motion";

export default function Loading({
  text = "Loading..."
}) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
        className="h-16 w-16 rounded-full border-4 border-violet-600 border-t-transparent"
      />

      <motion.p
        initial={{
          opacity: .5,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: .8,
        }}
        className="mt-6 text-lg font-medium text-gray-400"
      >
        {text}
      </motion.p>

    </div>
  );
}