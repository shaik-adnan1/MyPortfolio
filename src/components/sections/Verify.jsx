import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { useSplitReveal } from "../../hooks/useSplitReveal.js";
import { profile, verifiedAttributes, getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";

/** 10px check that draws itself in mint the moment its row is verified. */
function CheckGlyph({ checked }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid h-4 w-4 shrink-0 place-items-center border border-etch ${
        checked ? "verified-pulse border-mint" : ""
      }`}
    >
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
        <path
          d="M2 6.4L4.6 9L10 3"
          stroke="var(--color-mint)"
          strokeWidth="1.6"
          strokeLinecap="square"
          style={{
            strokeDasharray: 14,
            strokeDashoffset: checked ? 0 : 14,
            transition: "stroke-dashoffset 320ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </svg>
    </span>
  );
}

export function Verify() {
  const section = getSection("verify");
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const proseRef = useRef(null);
  const [checked, setChecked] = useState(0);

  useSplitReveal(proseRef, { start: "top 70%" });

  // Rows check off one at a time as the section scrubs past.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reduce) {
      setChecked(verifiedAttributes.length);
      return undefined;
    }

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 72%",
      end: "center 45%",
      scrub: true,
      onUpdate: (self) => {
        setChecked(Math.round(self.progress * verifiedAttributes.length));
      },
    });

    return () => trigger.kill();
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby="verify-title"
      className="shell section-rhythm relative"
    >
      <SectionHeader section={section} />

      <div className="grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <MonoLabel tone="dim" size="sm" className="mb-5 block">
              ATTRIBUTE SET
            </MonoLabel>

            <ul className="flex flex-col">
              {verifiedAttributes.map((attribute, index) => {
                const isChecked = index < checked;
                return (
                  <li
                    key={attribute.key}
                    className="flex items-center gap-3 border-b border-etch py-3.5 first:border-t"
                  >
                    <CheckGlyph checked={isChecked} />
                    <MonoLabel
                      tone={isChecked ? "mint" : "dim"}
                      size="sm"
                      className="w-[68px] shrink-0 transition-colors duration-320"
                    >
                      {isChecked ? "VERIFIED" : "PENDING"}
                    </MonoLabel>
                    <MonoLabel tone="dim" size="sm" className="hidden shrink-0 sm:inline">
                      ·
                    </MonoLabel>
                    <MonoLabel tone="dim" size="sm" className="w-[86px] shrink-0">
                      {attribute.key}
                    </MonoLabel>
                    <MonoLabel tone="bone" size="sm" strong className="ml-auto text-right">
                      {attribute.value}
                    </MonoLabel>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <p ref={proseRef} className="prose-vault text-[clamp(18px,1.7vw,26px)] leading-[1.45]">
            {profile.summary}
          </p>
        </div>
      </div>
    </section>
  );
}
