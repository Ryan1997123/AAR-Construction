import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { DUR, EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

export function ImageReveal({ children, className, as = "div", delay = 0, x = 0, onLoad = false, scale = 1.08, duration = DUR.image, immediate = false, style }: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
  delay?: number;
  x?: number;
  onLoad?: boolean;
  scale?: number;
  duration?: number;
  immediate?: boolean;
  style?: CSSProperties;
}) {
  const reducedMotion = useReducedMotionPreference();
  const Container = as === "span" ? motion.span : motion.div;
  return (
    <Container
      className={className}
      style={{ ...style, overflow: "hidden" }}
      initial={reducedMotion || immediate ? false : "hidden"}
      whileInView={reducedMotion || immediate || onLoad ? undefined : "visible"}
      animate={reducedMotion || immediate || onLoad ? "visible" : undefined}
      viewport={VIEWPORT}
    >
      <motion.span
        style={{ display: "block", width: "100%", height: "100%" }}
        variants={{
          hidden: { clipPath: "inset(100% 0 0 0)", x },
          visible: { clipPath: "inset(0 0 0 0)", x: 0, transition: { duration: reducedMotion ? 0 : DUR.image, ease: EASE, delay } },
        }}
      >
        <motion.span
          style={{ display: "block", width: "100%", height: "100%" }}
          variants={{
            hidden: { scale },
            visible: { scale: 1, transition: { duration: reducedMotion ? 0 : duration, ease: EASE, delay } },
          }}
        >
          {children}
        </motion.span>
      </motion.span>
    </Container>
  );
}
