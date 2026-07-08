import { motion } from "framer-motion";
import clsx from "clsx";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-90 text-white",

    secondary:
      "bg-white/5 border border-white/10 hover:bg-white/10 text-white",

    danger:
      "bg-red-600 hover:bg-red-500 text-white",

    success:
      "bg-green-600 hover:bg-green-500 text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",

    md: "px-5 py-3",

    lg: "px-7 py-4 text-lg",
  };

  return (
    <motion.button
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: .97,
      }}
      type={type}
      className={clsx(
        "rounded-2xl font-semibold transition-all duration-300",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}