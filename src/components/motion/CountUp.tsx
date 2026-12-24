import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { EASE, VIEWPORT, useReducedMotionPreference } from "@/lib/motion";

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT);
  const reducedMotion = useReducedMotionPreference();
  const match = value.match(/-?\d[\d,]*(?:\.\d+)?/);
  const numberText = match?.[0] ?? "";
  const target = Number(numberText.replace(/,/g, ""));
  const decimals = numberText.split(".")[1]?.length ?? 0;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!match || !inView || reducedMotion) return;
    const controls = animate(0, target, { duration: 1.2, ease: EASE, onUpdate: setCurrent });
    return () => controls.stop();
  }, [value, inView, reducedMotion, target, !!match]);

  const formatted = current.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const visible = !match || reducedMotion ? value : value.replace(numberText, formatted);

  return <span ref={ref} className="count-up" aria-label={value}><span className="sr-only">{value}</span><span className="count-up__final" aria-hidden="true">{value}</span><span className="count-up__value" aria-hidden="true">{visible}</span></span>;
}
