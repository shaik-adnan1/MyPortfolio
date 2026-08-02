import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

/**
 * Single registration point for the animation runtime.
 *
 * The two named eases here are the exact same curves as `--ease-instrument`
 * and `--ease-snap` in globals.css, so a GSAP tween and a CSS transition on the
 * same element settle identically. Motion tokens live in one place or they drift.
 */

let registered = false;

export function registerGsap() {
  if (registered) return;
  registered = true;

  gsap.registerPlugin(ScrollTrigger, CustomEase);

  // cubic-bezier(0.16, 1, 0.3, 1) — decisive, weighted, no overshoot.
  CustomEase.create("instrument", "M0,0 C0.16,1 0.3,1 1,1");
  // cubic-bezier(0.65, 0, 0.35, 1) — state flips and toggles.
  CustomEase.create("snap", "M0,0 C0.65,0 0.35,1 1,1");

  gsap.defaults({ ease: "instrument", duration: DUR.base });

  // Long frames must not cause GSAP to bail on the Lenis raf loop.
  gsap.ticker.lagSmoothing(0);
}

/** Motion tokens, seconds. Mirrors --dur-* in globals.css. */
export const DUR = {
  fast: 0.18,
  base: 0.52,
  slow: 0.9,
};

/** Child stagger window from the brief: 40–60ms. */
export const STAGGER = {
  tight: 0.018,
  base: 0.045,
  loose: 0.06,
};

/**
 * Wires Lenis into GSAP's ticker so scroll position, ScrollTrigger and every
 * scrubbed timeline advance on a single rAF pass.
 *
 * @param {import('lenis').default} lenis
 * @returns {() => void} teardown
 */
export function syncLenisWithScrollTrigger(lenis) {
  const onScroll = () => ScrollTrigger.update();
  const raf = (time) => lenis.raf(time * 1000);

  lenis.on("scroll", onScroll);
  gsap.ticker.add(raf);

  return () => {
    lenis.off("scroll", onScroll);
    gsap.ticker.remove(raf);
  };
}

/**
 * Applies will-change for the duration of a tween and strips it the moment the
 * tween settles — surgical, per the performance budget.
 *
 * @param {gsap.TweenVars} vars
 * @returns {gsap.TweenVars}
 */
export function withWillChange(vars) {
  return {
    ...vars,
    onStart() {
      gsap.set(this.targets(), { willChange: "transform, opacity" });
      vars.onStart?.call(this);
    },
    onComplete() {
      gsap.set(this.targets(), { willChange: "auto" });
      vars.onComplete?.call(this);
    },
  };
}

export { gsap, ScrollTrigger };
