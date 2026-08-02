import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger, syncLenisWithScrollTrigger } from "../lib/gsap.js";

/**
 * Module-level handle so non-React callers (the side rail, the HUD, the skip
 * link) can drive scroll without threading a ref through the tree.
 * @type {import('lenis').default | null}
 */
let instance = null;

export function getLenis() {
  return instance;
}

/**
 * Scrolls to a target, falling back to native smooth scroll when Lenis is not
 * running (reduced motion), and to an instant jump when that is also disabled.
 *
 * @param {string | HTMLElement} target
 * @param {{ immediate?: boolean }} [options]
 */
export function scrollToTarget(target, options = {}) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;

  if (instance) {
    instance.scrollTo(el, { offset: 0, duration: 1.1, ...options });
    return;
  }

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/**
 * Boots Lenis and marries it to ScrollTrigger.
 *
 * Under reduced motion Lenis is never constructed at all — the page uses plain
 * native scrolling, which is the honest interpretation of the preference.
 *
 * @param {boolean} enabled
 */
export function useLenis(enabled) {
  useEffect(() => {
    if (!enabled) {
      instance = null;
      // Native scrolling still needs ScrollTrigger to recalculate.
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      smoothWheel: true,
      // Touch devices keep their native momentum; overriding it feels wrong.
      syncTouch: false,
      autoRaf: false,
    });

    instance = lenis;
    const unsync = syncLenisWithScrollTrigger(lenis);
    ScrollTrigger.refresh();

    return () => {
      unsync();
      lenis.destroy();
      instance = null;
    };
  }, [enabled]);
}
