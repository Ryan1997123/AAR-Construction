import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

export function ImageReveal({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "span" }) {
  const reducedMotion = useReducedMotionPreference();
  const Container = as === "span" ? motion.span : motion.div;
  return (
    <Container
      className={className}
      style={{ overflow: "hidden" }}
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "visible"}
      animate={reducedMotion ? "visible" : undefined}
      viewport={VIEWPORT}
    >
      <motion.span
        style={{ display: "block", width: "100%", height: "100%" }}
        variants={{
          hidden: { clipPath: "inset(100% 0 0 0)" },
          visible: { clipPath: "inset(0 0 0 0)", transition: { duration: reducedMotion ? 0 : DUR.image, ease: EASE } },
        }}
      >
        <motion.span
          style={{ display: "block", width: "100%", height: "100%" }}
          variants={{
            hidden: { scale: 1.08 },
            visible: { scale: 1, transition: { duration: reducedMotion ? 0 : DUR.image, ease: EASE } },
          }}
        >
          {children}
        </motion.span>
      </motion.span>
    </Container>
  );
}
