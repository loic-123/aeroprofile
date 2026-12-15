import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  /** Classes for the wrapper, e.g. when it is itself a grid item. */
  className?: string;
}

const IS_LANDING = import.meta.env.VITE_LANDING_MODE === "1";

export function FadeIn({ children, delay = 0, className }: Props) {
  // The portfolio's HTML is complete before any script runs, so its entrance
  // is the same animation written in CSS (.fade-in in index.css): the text
  // shows with or without JavaScript.
  if (IS_LANDING) {
    return (
      <div
        className={className ? `fade-in ${className}` : "fade-in"}
        style={delay ? { animationDelay: `${delay}ms` } : undefined}
      >
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1],
        delay: delay / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}
