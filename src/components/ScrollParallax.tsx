import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scroll } from "motion/react";
import { useReducedMotionPreference } from "@/lib/motion";

/** Page titles: sink and fade while the next section slides over them. */
const HEROES = [
  ".hero > .site-container",
  ".professionals-hero > .site-container",
  ".residential-hero > .container-site",
  ".commercial-hero > .container-site",
  ".portfolio-hero > .site-container",
  ".portfolio-list-hero > .site-container",
  ".project-detail-title-band > .container-site",
].join(",");

/** Large photos: drift inside their frames. */
const PHOTOS = [
  ".featured-image img",
  ".about-photo img",
  ".residential-coops-photo img",
  ".residential-process-photo img",
  ".commercial-how-we-work-photo img",
  ".professional-row-how .professional-photo img",
  ".professional-row-quality .professional-photo img",
].join(",");

/** Text beside those photos: moves at its own speed on wide screens. */
const LAYERS = [
  ".professional-copy",
  ".residential-coops-copy",
  ".commercial-how-we-work-copy",
].join(",");

/** Closing sections: uncovered from behind as they scroll in. */
const REVEALS = [
  ".estimate-cta > .container-site",
  ".professionals-cta > .site-container",
  ".site-footer > *",
].join(",");

const HERO_DEPTH = 0.45;
const PHOTO_DRIFT = 9;
const LAYER_SHIFT = 40;
const REVEAL_SHIFT = 90;
const REVEAL_SHIFT_PHONE = 44;

export function ScrollParallax() {
  const { pathname, search } = useLocation();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;

    const stops: Array<() => void> = [];
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const each = (selector: string, run: (element: HTMLElement) => () => void) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        const stop = run(element);
        stops.push(() => {
          stop();
          element.style.translate = "";
          element.style.scale = "";
          element.style.opacity = "";
        });
      });
    };

    each(HEROES, (element) => {
      const section = element.parentElement ?? element;
      const top = Math.round(section.getBoundingClientRect().top + window.scrollY);
      return scroll((progress: number) => {
        element.style.translate = `0 ${(progress * section.offsetHeight * HERO_DEPTH).toFixed(1)}px`;
        element.style.opacity = String(Math.max(0, 1 - progress * 1.1));
      }, { target: section, offset: [`start ${top}px`, "end start"] });
    });

    each(PHOTOS, (element) => {
      element.style.scale = String(1 + (PHOTO_DRIFT * 2 + 1) / 100);
      return scroll((progress: number) => {
        element.style.translate = `0 ${((progress * 2 - 1) * PHOTO_DRIFT).toFixed(2)}%`;
      }, { target: element.closest("figure, picture") ?? element, offset: ["start end", "end start"] });
    });

    if (wide) {
      each(LAYERS, (element) => scroll((progress: number) => {
        element.style.translate = `0 ${((1 - progress * 2) * LAYER_SHIFT).toFixed(1)}px`;
      }, { target: element.parentElement ?? element, offset: ["start end", "end start"] }));
    }

    const revealShift = wide ? REVEAL_SHIFT : REVEAL_SHIFT_PHONE;
    each(REVEALS, (element) => {
      const section = element.parentElement ?? element;
      return scroll((progress: number) => {
        element.style.translate = `0 ${(-(1 - progress) * revealShift).toFixed(1)}px`;
      }, { target: section, offset: ["start end", "end end"] });
    });

    return () => stops.forEach((stop) => stop());
  }, [pathname, search, reducedMotion]);

  return null;
}