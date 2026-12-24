import { motion, useScroll, useTransform } from "motion/react";
import type { ReactNode, RefObject } from "react";
import { useReducedMotionPreference } from "@/lib/motion";

export function Parallax({ target, distance, children }: {
  target: RefObject<HTMLElement | null>;
  distance: number;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);
  const enabled = !reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return <motion.span className="parallax-photo" style={enabled ? { y, scale: 1.1 } : undefined}>{children}</motion.span>;
}
