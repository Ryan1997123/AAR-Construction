import { useEffect } from "react";
import { animate } from "motion/react";
import { useReducedMotionPreference } from "@/lib/motion";
import { useCursorState, usePointerPosition } from "motion-plus/react";

/** Every button on the site. New buttons are picked up automatically. */
const BUTTONS = "button:not([data-no-button-motion]):not(.yarl__button), .btn, [data-button], .field-file-button";
const PULL = 0.18;
const MAX_SHIFT = 6;
const FOLLOW = { type: "spring", stiffness: 300, damping: 24, mass: 0.5 } as const;

const limit = (value: number) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, value * PULL));

/** Makes buttons lean slightly toward the mouse. Mounted once in the site layout. */
export function ButtonMotion() {
  const { target } = useCursorState();
  const pointer = usePointerPosition();
  const reducedMotion = useReducedMotionPreference();
  const button = target instanceof HTMLElement && target.matches(BUTTONS) && !target.matches(":disabled") ? target : null;

  useEffect(() => {
    if (!button || reducedMotion) return;

    const box = button.getBoundingClientRect();
    const [startX = 0, startY = 0] = (button.style.translate || "0 0").split(" ").map(parseFloat);
    const centerX = box.left - startX + box.width / 2;
    const centerY = box.top - startY + box.height / 2;
    const position = { x: startX, y: startY };
    const render = () => { button.style.translate = `${position.x.toFixed(2)}px ${position.y.toFixed(2)}px`; };
    const moveTo = (x: number, y: number) => animate(position, { x, y }, { ...FOLLOW, onUpdate: render });

    let animation: ReturnType<typeof moveTo> | null = null;
    const follow = () => {
      animation?.stop();
      animation = moveTo(limit(pointer.x.get() - centerX), limit(pointer.y.get() - centerY));
    };
    follow();
    const stopX = pointer.x.on("change", follow);
    const stopY = pointer.y.on("change", follow);

    return () => {
      stopX();
      stopY();
      animation?.stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        button.style.translate = "";
      } else {
        void moveTo(0, 0).then(() => {
          if (!button.matches(":hover")) button.style.translate = "";
        });
      }
    };
  }, [button, pointer.x, pointer.y, reducedMotion]);

  return null;
}