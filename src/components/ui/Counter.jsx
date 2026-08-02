import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { MonoLabel } from "./MonoLabel.jsx";
import { CornerBrackets } from "./CornerBrackets.jsx";

/**
 * A scrubbed metric. The numeral counts up tied 1:1 to scroll position and a
 * hairline bar fills in parallel — both driven off the same progress value, so
 * they can never disagree.
 *
 * Used for the only two hard numbers in the resume: the 25–30% API improvement
 * and the 500+ event attendance. They get the same treatment deliberately, so
 * the page rhymes with itself.
 *
 * The numeral is aria-hidden while it ticks; the static sentence underneath it
 * is what a screen reader actually reads.
 *
 * @param {{ to: number, suffix?: string, range?: string, caption: string,
 *   note?: string, srText: string, size?: 'lg'|'xl' }} props
 */
export function Counter({ to, suffix = "", range, caption, note, srText, size = "xl" }) {
  const rootRef = useRef(null);
  const numberRef = useRef(null);
  const barRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const number = numberRef.current;
    const bar = barRef.current;
    if (!root || !number || !bar) return undefined;

    if (reduce) {
      number.textContent = String(to);
      gsap.set(bar, { scaleX: 1 });
      return undefined;
    }

    number.textContent = "0";
    gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 88%",
      end: "top 38%",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        number.textContent = String(Math.round(progress * to));
        gsap.set(bar, { scaleX: progress });
      },
    });

    return () => {
      trigger.kill();
      gsap.set(bar, { clearProps: "transform" });
    };
  }, [to, reduce]);

  const numeralSize =
    size === "xl"
      ? "text-[clamp(64px,11vw,150px)]"
      : "text-[clamp(48px,8vw,110px)]";

  return (
    <div ref={rootRef} className="relative border border-etch bg-panel px-6 py-7 md:px-9 md:py-9">
      <CornerBrackets tone="amber" />

      <p aria-hidden="true" className={`${numeralSize} font-display text-amber leading-[0.85]`}>
        <span ref={numberRef} className="tabular-nums">
          0
        </span>
        {suffix}
      </p>

      {/* Track + fill. Fill is scaleX only — no width tween. */}
      <div aria-hidden="true" className="relative mt-6 h-[2px] w-full bg-etch">
        <div ref={barRef} className="absolute inset-0 origin-left bg-amber" />
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        {range && (
          <MonoLabel tone="amber" size="sm" strong aria-hidden="true">
            {range}
          </MonoLabel>
        )}
        <MonoLabel tone="bone" size="sm" aria-hidden="true">
          {caption}
        </MonoLabel>
        {note && (
          <MonoLabel tone="dim" size="sm" className="normal-case tracking-[0.04em]" aria-hidden="true">
            {note}
          </MonoLabel>
        )}
      </div>

      <p className="visually-hidden">{srText}</p>
    </div>
  );
}
