import { createContext, useContext, type ReactNode } from "react";
import { motion } from "motion/react";
import { DUR, EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

const GroupContext = createContext(false);
const tags = { div: motion.div, article: motion.article, h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, li: motion.li };
const groupTags = { div: motion.div, ul: motion.ul, ol: motion.ol };

type RevealProps = {
  as?: keyof typeof tags;
  delay?: number;
  className?: string;
  id?: string;
  children: ReactNode;
};

export function Reveal({ as = "div", delay = 0, children, ...props }: RevealProps) {
  const Component = tags[as];
  const grouped = useContext(GroupContext);
  const reducedMotion = useReducedMotionPreference();

  return (
    <Component
      {...props}
      initial={reducedMotion ? false : grouped ? undefined : "hidden"}
      whileInView={reducedMotion || grouped ? undefined : "visible"}
      viewport={VIEWPORT}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: DUR.text, ease: EASE, delay } },
      }}
      animate={reducedMotion ? { opacity: 1, y: 0, transition: { duration: 0 } } : undefined}
    >
      {children}
    </Component>
  );
}

export function RevealGroup({ children, stagger = 0.08, className, as = "div" }: {
  children: ReactNode;
  stagger?: number;
  className?: string;
  as?: keyof typeof groupTags;
}) {
  const reducedMotion = useReducedMotionPreference();
  const Component = groupTags[as];
  return (
    <GroupContext.Provider value={!reducedMotion}>
      <Component
        className={className}
        initial={reducedMotion ? false : "hidden"}
        whileInView={reducedMotion ? undefined : "visible"}
        viewport={VIEWPORT}
        variants={{ visible: { transition: { staggerChildren: stagger } } }}
      >
        {children}
      </Component>
    </GroupContext.Provider>
  );
}
