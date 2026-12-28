"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

const LenisContext = createContext<{ current: Lenis | null }>({ current: null });

/** Smooth, inertial scrolling. Skipped entirely when the visitor prefers reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis.current?.destroy();
      lenis.current = null;
    };
    const start = () => {
      if (lenis.current) return;
      const l = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.current = l;
      const tick = (t: number) => {
        l.raf(t);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const sync = () => (mq.matches ? stop() : start());
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to an in-page anchor, through Lenis when it is running. */
export function useScrollTo() {
  const lenis = useContext(LenisContext);
  return (hash: string) => {
    const el = document.querySelector(hash);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el as HTMLElement, { offset: -70 });
    else el.scrollIntoView();
    history.replaceState(null, "", hash);
  };
}
