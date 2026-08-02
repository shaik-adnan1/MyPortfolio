import { useEffect } from "react";
import SplitType from "split-type";
import { gsap, ScrollTrigger, DUR, STAGGER } from "../lib/gsap.js";
import { prefersReducedMotion } from "./useReducedMotion.js";

/**
 * Per-line masked reveal.
 *
 * Each split line is wrapped in an `overflow: hidden` block and translated from
 * below, so the mask is achieved with pure `transform` — no clip-path tween, no
 * layout property touched.
 *
 * The split is reverted the moment the reveal completes, which restores the
 * original clean markup. That means no wrapper soup left in the DOM for screen
 * readers, and resize re-flow stops being a problem the instant it would
 * otherwise become one.
 *
 * @param {React.RefObject<HTMLElement>} ref
 * @param {{ start?: string, stagger?: number, delay?: number, enabled?: boolean }} [options]
 */
export function useSplitReveal(ref, options = {}) {
  const {
    start = "top 70%",
    stagger = STAGGER.loose,
    delay = 0,
    enabled = true,
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return undefined;

    // Reduced motion: no split, no translate — a plain 200ms fade.
    if (prefersReducedMotion()) {
      gsap.set(element, { opacity: 0 });
      const trigger = ScrollTrigger.create({
        trigger: element,
        start,
        once: true,
        onEnter: () => gsap.to(element, { opacity: 1, duration: 0.2, ease: "none" }),
      });
      return () => {
        trigger.kill();
        gsap.set(element, { clearProps: "opacity" });
      };
    }

    let split = null;
    let trigger = null;
    let resizeTimer = 0;
    let cancelled = false;

    const build = () => {
      if (cancelled || !ref.current) return;

      split = new SplitType(element, { types: "lines", tagName: "span" });

      split.lines.forEach((line) => {
        const mask = document.createElement("span");
        mask.style.display = "block";
        mask.style.overflow = "hidden";
        line.parentNode.insertBefore(mask, line);
        mask.appendChild(line);
        line.style.display = "block";
        line.style.willChange = "transform";
      });

      gsap.set(split.lines, { yPercent: 110 });

      trigger = ScrollTrigger.create({
        trigger: element,
        start,
        once: true,
        onEnter: () => {
          gsap.to(split.lines, {
            yPercent: 0,
            duration: DUR.slow,
            delay,
            stagger,
            ease: "instrument",
            onComplete: () => {
              // Hand the markup back exactly as it was authored.
              split?.revert();
              split = null;
            },
          });
        },
      });
    };

    const teardown = () => {
      trigger?.kill();
      trigger = null;
      split?.revert();
      split = null;
    };

    const onResize = () => {
      // Only relevant while the reveal is still pending — once it completes the
      // split is already gone and the text re-flows on its own.
      if (!split) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        teardown();
        build();
      }, 180);
    };

    // Splitting before the webfonts land produces line breaks that are wrong
    // the moment they swap in.
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    fontsReady.then(build);
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      teardown();
    };
  }, [ref, start, stagger, delay, enabled]);
}

/**
 * Generic "mask up from below" reveal for elements that are not prose — bullets,
 * chips, log rows. Same motion language as the split reveal, no text splitting.
 *
 * @param {React.RefObject<HTMLElement>} scopeRef container to search within
 * @param {string} selector children to stagger
 * @param {{ start?: string, stagger?: number, y?: number }} [options]
 */
export function useStaggerReveal(scopeRef, selector, options = {}) {
  const { start = "top 78%", stagger = STAGGER.base, y = 18 } = options;

  useEffect(() => {
    const element = scopeRef.current;
    if (!element) return undefined;

    const targets = Array.from(element.querySelectorAll(selector));
    if (!targets.length) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 0 });
      const trigger = ScrollTrigger.create({
        trigger: element,
        start,
        once: true,
        onEnter: () => gsap.to(targets, { opacity: 1, duration: 0.2, ease: "none" }),
      });
      return () => {
        trigger.kill();
        gsap.set(targets, { clearProps: "opacity" });
      };
    }

    gsap.set(targets, { opacity: 0, y, willChange: "transform, opacity" });

    const trigger = ScrollTrigger.create({
      trigger: element,
      start,
      once: true,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: DUR.base,
          stagger,
          ease: "instrument",
          onComplete: () => gsap.set(targets, { willChange: "auto" }),
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.set(targets, { clearProps: "opacity,transform,willChange" });
    };
  }, [scopeRef, selector, start, stagger, y]);
}
