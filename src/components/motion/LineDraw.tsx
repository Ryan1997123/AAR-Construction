import { motion } from "motion/react";
import { EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

export function LineDraw({ className }: { className?: string }) {
  const reducedMotion = useReducedMotionPreference();
  return (
    <motion.span
      className={className}
      aria-hidden="true"
      style={{ transformOrigin: "left" }}
      initial={reducedMotion ? false : { scaleX: 0 }}
      whileInView={reducedMotion ? undefined : { scaleX: 1 }}
      animate={reducedMotion ? { scaleX: 1, transition: { duration: 0 } } : undefined}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, ease: EASE }}
    />
  );
}
