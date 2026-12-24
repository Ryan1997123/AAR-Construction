import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotionPreference } from "@/lib/motion";

export function SmoothScroll({ readyRoute }: { readyRoute: string }) {
  const lenisRef = useRef<Lenis | null>(null);
  const previousRoute = useRef("");
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: coarse)");
    let frame = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
    const update = () => {
      stop();
      if (reducedMotion || pointer.matches || navigator.maxTouchPoints > 0) return;
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      const tick = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    update();
    pointer.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      stop();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const route = `${pathname}${search}`;
    if (previousRoute.current !== route || !hash) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }
    previousRoute.current = route;
  }, [pathname, search, hash]);

  useEffect(() => {
    if (readyRoute !== `${pathname}${search}` || !hash || hash === "#main-content") return;

    let active = true;
    let frame = 0;
    void document.fonts.ready.then(() => {
      if (!active) return;
      frame = requestAnimationFrame(() => {
        const id = pathname === "/contact" && (hash === "#estimate" || hash === "#bid") ? "inquiry" : hash.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target.getBoundingClientRect().top + window.scrollY, { offset: -96 });
        } else {
          target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
        }
      });
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [pathname, search, hash, readyRoute]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== pathname || url.search !== search || !url.hash || url.hash === "#main-content") return;
      const id = pathname === "/contact" && (url.hash === "#estimate" || url.hash === "#bid") ? "inquiry" : url.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      if (url.hash !== hash) {
        navigate({ pathname, search, hash: url.hash }, { preventScrollReset: true });
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(target.getBoundingClientRect().top + window.scrollY, { offset: -96 });
      } else {
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, search, hash, navigate]);

  return null;
}
