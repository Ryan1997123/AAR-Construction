import { useSyncExternalStore } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const DUR = { fast: 0.25, text: 0.6, image: 1.0 } as const;
export const VIEWPORT = { once: true, amount: 0.3 } as const;

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
}
