import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useLocation } from "react-router-dom";
import { DUR, EASE, useReducedMotionPreference } from "@/lib/motion";

const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

export function ViewCursor() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotionPreference();
  const { pathname, search } = useLocation();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    setVisible(false);
  }, [pathname, search]);

  useEffect(() => {
    const media = window.matchMedia(POINTER_QUERY);
    let initialized = false;
    const hide = () => setVisible(false);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        hide();
        return;
      }
      if (!initialized) {
        springX.jump(event.clientX);
        springY.jump(event.clientY);
        initialized = true;
      }
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(event.target instanceof Element && Boolean(event.target.closest('[data-cursor="view"]')));
    };
    const leave = (event: PointerEvent) => {
      if (!(event.relatedTarget instanceof Element) || !event.relatedTarget.closest('[data-cursor="view"]')) hide();
    };
    const updateListeners = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      hide();
      initialized = false;
      if (media.matches && !reducedMotion) {
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerover", move);
        window.addEventListener("pointerout", leave);
        window.addEventListener("pointercancel", hide);
        window.addEventListener("blur", hide);
      }
    };
    updateListeners();
    media.addEventListener("change", updateListeners);
    return () => {
      media.removeEventListener("change", updateListeners);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
    };
  }, [reducedMotion, springX, springY, x, y]);

  return (
    <motion.div
      className="view-cursor"
      aria-hidden="true"
      initial={false}
      animate={{ scale: visible && !reducedMotion ? 1 : 0 }}
      transition={{ duration: DUR.fast, ease: EASE }}
      style={{ x: springX, y: springY }}
    >
      VIEW
    </motion.div>
  );
}
