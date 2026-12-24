import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { EASE, useReducedMotionPreference } from "@/lib/motion";

function Slide({ children, scale }: { children: ReactNode; scale: boolean }) {
  const present = useIsPresent();
  const reducedMotion = useReducedMotionPreference();
  return (
    <motion.div
      className="fade-carousel__slide"
      aria-hidden={!present}
      initial={reducedMotion ? false : { opacity: 0, scale: scale ? 1.04 : 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function FadeCarousel({ label, className, items, index, onChange, previousLabel, nextLabel, previousClassName, nextClassName, scale = false }: {
  label: string;
  className: string;
  items: ReactNode[];
  index: number;
  onChange: (index: number) => void;
  previousLabel: string;
  nextLabel: string;
  previousClassName: string;
  nextClassName: string;
  scale?: boolean;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (direction: number) => onChange((index + direction + items.length) % items.length);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  };

  return (
    <div className={`motion-carousel fade-carousel ${className}`} role="group" aria-label={label} tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => { if (event.target === event.currentTarget || (event.target instanceof Element && !event.target.closest("button"))) start.current = { x: event.clientX, y: event.clientY }; }}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { start.current = null; }}
    >
      <AnimatePresence initial={false}>
        <Slide key={index} scale={scale}>{items[index]}</Slide>
      </AnimatePresence>
      <button className={previousClassName} type="button" aria-label={previousLabel} onClick={() => move(-1)}><span aria-hidden="true">←</span></button>
      <button className={nextClassName} type="button" aria-label={nextLabel} onClick={() => move(1)}><span aria-hidden="true">→</span></button>
    </div>
  );
}
