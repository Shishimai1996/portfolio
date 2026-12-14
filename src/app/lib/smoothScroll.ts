"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** The active smooth-scroll instance, or null (reduced motion / not started). */
export const getLenis = () => lenis;

/**
 * Start inertia ("buttery") scrolling for the whole page.
 * Skipped for users who prefer reduced motion. Returns a cleanup function.
 */
export const startSmoothScroll = () => {
  if (lenis) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const instance = new Lenis({
    lerp: 0.09, // lower = floatier; 0.1 is Lenis' default
    wheelMultiplier: 1,
    smoothWheel: true,
  });
  lenis = instance;

  // Drive Lenis from GSAP's ticker so ScrollTrigger animations stay in sync.
  instance.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
};

/** Scroll to a Y position, using Lenis when active so it eases the same way. */
export const smoothScrollTo = (top: number) => {
  if (lenis) {
    lenis.scrollTo(top, { duration: 1.1, easing: easeOutExpo });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
};

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
