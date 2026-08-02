import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";

const INTERACTIVE = "a, button, [data-interactive]";

/**
 * A 6px amber dot inside a 28px etched ring.
 *
 * Desktop and fine pointers only. Everything is `transform` inside a single rAF
 * loop — no layout reads on the hot path, no React state per frame.
 *
 * Over an interactive element the ring opens to 48px and the dot inverts.
 * Over the HUD it becomes a crosshair, because that is an instrument, not a link.
 */
export function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    // A trailing cursor is motion, and hiding the native one without a good
    // replacement is worse than not having one. Reduced motion opts out fully.
    if (reduce) return undefined;
    if (!window.matchMedia?.("(pointer: fine)").matches) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    document.documentElement.setAttribute("data-cursor", "custom");

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pointer };
    let frame = 0;
    let visible = false;

    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;

      if (!visible) {
        visible = true;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }

      const target = event.target;
      const mode = target.closest?.("[data-hud]")
        ? "hud"
        : target.closest?.(INTERACTIVE)
          ? "interactive"
          : "idle";

      if (ring.dataset.mode !== mode) ring.dataset.mode = mode;
      if (dot.dataset.mode !== mode) dot.dataset.mode = mode;
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const tick = () => {
      // The dot is exact; the ring lags slightly so the pair has weight.
      ringPos.x += (pointer.x - ringPos.x) * 0.18;
      ringPos.y += (pointer.y - ringPos.y) * 0.18;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeAttribute("data-cursor");
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" data-mode="idle">
        <span className="cursor-cross cursor-cross-h" />
        <span className="cursor-cross cursor-cross-v" />
      </div>
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" data-mode="idle" />
    </>
  );
}

/**
 * Magnetic pull for primary CTAs: within 60px the element leans toward the
 * cursor, capped at 8px. Transform only, and it releases on pointer leave.
 *
 * @param {React.RefObject<HTMLElement>} ref
 * @param {{ radius?: number, max?: number, enabled?: boolean }} [options]
 */
export function useMagnetic(ref, options = {}) {
  const { radius = 60, max = 8, enabled = true } = options;
  const reduce = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled || reduce) return undefined;
    if (!window.matchMedia?.("(pointer: fine)").matches) return undefined;

    let frame = 0;
    let rect = element.getBoundingClientRect();

    const measure = () => {
      rect = element.getBoundingClientRect();
    };

    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const distance = Math.hypot(dx, dy);

        if (distance > radius + Math.max(rect.width, rect.height) / 2) {
          element.style.transform = "translate3d(0, 0, 0)";
          return;
        }

        const pull = Math.min(1, radius / Math.max(distance, 1));
        const x = Math.max(-max, Math.min(max, dx * 0.35 * pull));
        const y = Math.max(-max, Math.min(max, dy * 0.35 * pull));
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      element.style.transform = "translate3d(0, 0, 0)";
    };

    measure();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    element.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      element.removeEventListener("pointerleave", onLeave);
      element.style.transform = "";
    };
  }, [ref, radius, max, enabled, reduce]);
}
