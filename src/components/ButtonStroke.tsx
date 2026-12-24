import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { animate, hover, inView } from "motion/react";
import { useReducedMotionPreference } from "@/lib/motion";

/** Main call-to-action buttons. The stroke also runs on hover for the header and navy buttons. */
const BUTTONS = ".btn-primary, .btn-dark";
const AUTOPLAY = "main .btn-primary, .estimate-cta .btn-primary";
const LAP_SECONDS = 2.2;
const INTRO_LAPS = 2;
const TAIL = 0.3;

/** Angle, in degrees clockwise from the top, of a point part-way around the button's edge. */
function edgeAngle(progress: number, width: number, height: number) {
  const distance = (((progress % 1) + 1) % 1) * 2 * (width + height);
  let x = 0;
  let y = 0;
  if (distance < width) { x = distance; }
  else if (distance < width + height) { x = width; y = distance - width; }
  else if (distance < 2 * width + height) { x = 2 * width + height - distance; y = height; }
  else { y = 2 * (width + height) - distance; }
  return (Math.atan2(x - width / 2, height / 2 - y) * 180) / Math.PI;
}

/** A light that runs around a button's edge: twice when it first appears, then whenever it is hovered. */
export function ButtonStroke() {
  const { pathname, search } = useLocation();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;
    const stops: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>(BUTTONS).forEach((button) => {
      let lap: ReturnType<typeof animate> | null = null;

      const stop = () => {
        lap?.stop();
        lap = null;
        button.removeAttribute("data-stroke");
      };
      const run = (laps: number) => {
        if (button.matches(":disabled")) return;
        stop();
        const { offsetWidth: width, offsetHeight: height } = button;
        button.setAttribute("data-stroke", "");
        lap = animate(0, 1, {
          duration: LAP_SECONDS,
          ease: "linear",
          repeat: laps - 1,
          onUpdate: (progress) => {
            const tail = edgeAngle(progress - TAIL, width, height);
            const head = edgeAngle(progress, width, height);
            button.style.setProperty("--stroke-from", `${tail.toFixed(1)}deg`);
            button.style.setProperty("--stroke-span", `${((head - tail + 360) % 360).toFixed(1)}deg`);
          },
          onComplete: stop,
        });
      };

      stops.push(stop, hover(button, () => {
        run(Infinity);
        return stop;
      }));
      if (button.matches(AUTOPLAY)) {
        let played = false;
        stops.push(inView(button, () => {
          if (played) return;
          played = true;
          run(INTRO_LAPS);
        }, { amount: 1 }));
      }
    });

    return () => stops.forEach((stop) => stop());
  }, [pathname, search, reducedMotion]);

  return null;
}