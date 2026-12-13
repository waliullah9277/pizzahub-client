"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  // true: page load e sathe sathe animate (hero er jonno)
  // false: scroll kore screen e ashle animate (default)
  immediate?: boolean;
}

const offsets = {
  up: { y: 24 },
  left: { x: -28 },
  right: { x: 28 },
  none: {},
};

export default function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  immediate = false,
}: FadeInProps) {
  const reduceMotion = useReducedMotion();

  // Jara OS e "reduce motion" on rakhe tader jonno animation nai
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const hidden = { opacity: 0, ...offsets[direction] };
  const visible = { opacity: 1, x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={hidden}
      {...(immediate
        ? { animate: visible }
        : {
            whileInView: visible,
            viewport: { once: true, amount: 0.2 },
          })}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
