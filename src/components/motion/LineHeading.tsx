import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";

export function LineHeading({ children, className, delay = 0 }: { children: string; className?: string; delay?: number }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [lines, setLines] = useState<number[] | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const words = children.split(" ");

  useLayoutEffect(() => {
    let active = true;
    const measure = () => {
      if (!active || !heading.current) return;
      const positions: number[] = [];
      const indices = Array.from(heading.current.querySelectorAll<HTMLElement>(".line-heading-word")).map((word) => {
        const top = word.offsetTop;
        if (!positions.includes(top)) positions.push(top);
        return positions.indexOf(top);
      });
      setLines(indices);
    };
    measure();
    void document.fonts.ready.then(measure);
    return () => { active = false; };
  }, [children]);

  return (
    <h1 ref={heading} className={className} aria-label={children}>
      {words.map((word, index) => (
        <span key={index} aria-hidden="true">
          <span className="line-heading-word">
            <motion.span
              style={{ display: "inline-block" }}
              initial={reducedMotion ? false : { y: "100%" }}
              animate={reducedMotion || lines ? { y: 0 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 0.8, ease: EASE, delay: reducedMotion ? 0 : delay + (lines?.[index] ?? 0) * 0.08 }}
            >{word}</motion.span>
          </span>{index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}
