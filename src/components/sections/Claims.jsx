import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { claims, getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";
import { CornerBrackets } from "../ui/CornerBrackets.jsx";

const SIGNATURE_PATH = "M1 17C6 4 10 24 15 12S24 3 29 15s7 2 10-6";

export function Claims() {
  const section = getSection("claims");
  const reduce = useReducedMotion();
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const cards = root.querySelectorAll("[data-claim]");
    const signatures = root.querySelectorAll("[data-signature]");
    if (!cards.length) return undefined;

    if (reduce) {
      gsap.set(signatures, { strokeDashoffset: 0 });
      return undefined;
    }

    // Diagonal arrival: each card comes in from down-and-left, not straight up.
    gsap.set(cards, { opacity: 0, x: -14, y: 26 });
    gsap.set(signatures, { strokeDashoffset: 90 });

    const timeline = gsap.timeline({ paused: true });

    timeline.to(cards, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 0.52,
      stagger: 0.06,
      ease: "instrument",
      onComplete: () => gsap.set(cards, { clearProps: "willChange" }),
    });

    timeline.to(
      signatures,
      { strokeDashoffset: 0, duration: 0.6, stagger: 0.06, ease: "instrument" },
      0.24,
    );

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 74%",
      once: true,
      onEnter: () => timeline.play(),
    });

    return () => {
      trigger.kill();
      timeline.kill();
      gsap.set(cards, { clearProps: "opacity,transform,willChange" });
    };
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby="claims-title"
      className="shell section-rhythm"
    >
      <SectionHeader section={section} />

      <ul className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-x-6 lg:gap-y-8 [&>li:nth-child(even)]:lg:mt-16">
        {claims.map((claim) => (
          <li key={claim.key} data-claim>
            <article className="group relative h-full border border-etch bg-panel px-6 py-7 transition-transform duration-520 ease-instrument hover:-translate-y-1 md:px-8 md:py-9">
              <CornerBrackets tone="etch" />

              {/* The copper edge slides down on hover. Rules only — copper never
                  carries text, it fails AA at 3.80:1. */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-copper transition-transform duration-520 ease-instrument group-hover:scale-y-100"
              />

              <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                <MonoLabel
                  tone="amber"
                  strong
                  className="shrink-0 normal-case tracking-[0.06em] md:w-[150px]"
                >
                  {claim.key}
                </MonoLabel>

                <p className="prose-vault flex-1 text-[16px] md:text-[17px]">{claim.body}</p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4">
                <MonoLabel tone="dim" size="sm">
                  ALG HS256 · SIGNED
                </MonoLabel>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 42 24"
                  className="h-6 w-[42px] shrink-0 overflow-visible"
                  fill="none"
                >
                  <path
                    data-signature
                    d={SIGNATURE_PATH}
                    stroke="var(--color-mint)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    style={{ strokeDasharray: 90, strokeDashoffset: 90 }}
                  />
                </svg>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
