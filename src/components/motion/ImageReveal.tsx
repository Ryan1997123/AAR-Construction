import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotionPreference();
  return (
    <motion.div
      className={className}
      style={{ overflow: "hidden" }}
      initial={reducedMotion ? false : { clipPath: "inset(100% 0 0 0)" }}
      whileInView={reducedMotion ? undefined : { clipPath: "inset(0 0 0 0)" }}
      animate={reducedMotion ? { clipPath: "inset(0 0 0 0)", transition: { duration: 0 } } : undefined}
      viewport={VIEWPORT}
      transition={{ duration: DUR.image, ease: EASE }}
    >
      <motion.div
        style={{ width: "100%", height: "100%" }}
        initial={reducedMotion ? false : { scale: 1.08 }}
        whileInView={reducedMotion ? undefined : { scale: 1 }}
        animate={reducedMotion ? { scale: 1, transition: { duration: 0 } } : undefined}
        viewport={VIEWPORT}
        transition={{ duration: DUR.image, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
