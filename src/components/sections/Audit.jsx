import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { richText } from "../../lib/richText.jsx";
import { education, leadership } from "../../data/education.js";
import { getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";
import { Counter } from "../ui/Counter.jsx";

/** A node pinned to the rail. Lights amber once its entry is revealed. */
function RailNode({ elevated = false }) {
  return (
    <span
      aria-hidden="true"
      data-node
      className={`absolute left-0 top-[7px] h-[9px] w-[9px] -translate-x-[4px] border bg-vault transition-colors duration-520 md:left-[112px] ${
        elevated ? "border-mint" : "border-etch"
      }`}
    />
  );
}

function AuditEntry({ period, children, elevated = false }) {
  return (
    <li data-audit-entry className="relative pl-6 md:pl-[142px]">
      <RailNode elevated={elevated} />
      <MonoLabel
        tone={elevated ? "mint" : "dim"}
        size="sm"
        className="mb-2 block md:absolute md:left-0 md:top-0 md:mb-0 md:w-[96px] md:text-right"
      >
        {period}
      </MonoLabel>
      {children}
    </li>
  );
}

export function Audit() {
  const section = getSection("audit");
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const railRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    if (!root) return undefined;

    const entries = Array.from(root.querySelectorAll("[data-audit-entry]"));

    if (reduce) {
      if (rail) gsap.set(rail, { strokeDashoffset: 0 });
      return undefined;
    }

    // The rail draws in lockstep with scroll position — pathLength="1" makes the
    // dash maths exactly the ScrollTrigger progress value.
    let railTrigger;
    if (rail) {
      gsap.set(rail, { strokeDashoffset: 1 });
      railTrigger = ScrollTrigger.create({
        trigger: root,
        start: "top 72%",
        end: "bottom 88%",
        scrub: true,
        onUpdate: (self) => gsap.set(rail, { strokeDashoffset: 1 - self.progress }),
      });
    }

    // Entries light up in sequence as the rail passes them.
    const entryTriggers = entries.map((entry) => {
      gsap.set(entry, { opacity: 0, y: 18 });
      return ScrollTrigger.create({
        trigger: entry,
        start: "top 86%",
        once: true,
        onEnter: () => {
          gsap.to(entry, { opacity: 1, y: 0, duration: 0.52, ease: "instrument" });
          const node = entry.querySelector("[data-node]");
          if (node && !node.classList.contains("border-mint")) {
            node.classList.remove("border-etch");
            node.classList.add("border-amber", "bg-amber");
          }
        },
      });
    });

    return () => {
      railTrigger?.kill();
      entryTriggers.forEach((trigger) => trigger.kill());
      gsap.set(entries, { clearProps: "opacity,transform" });
    };
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby="audit-title"
      className="shell section-rhythm"
    >
      <SectionHeader section={section} />

      <div className="relative">
        {/* The rail itself. Non-scaling stroke keeps it a true hairline while
            the SVG is stretched to the height of the log. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-full w-px md:left-[112px]"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          <line x1="0.5" y1="0" x2="0.5" y2="1" stroke="var(--color-etch)" vectorEffect="non-scaling-stroke" />
          <line
            ref={railRef}
            x1="0.5"
            y1="0"
            x2="0.5"
            y2="1"
            stroke="var(--color-amber)"
            pathLength="1"
            vectorEffect="non-scaling-stroke"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>

        <ol className="flex flex-col gap-12">
          <li className="relative pl-6 md:pl-[142px]">
            <MonoLabel tone="dim" size="sm" strong>
              EDUCATION
            </MonoLabel>
          </li>

          {education.map((entry) => (
            <AuditEntry key={entry.id} period={entry.period}>
              {/* Capped so the score reads as belonging to this row rather than
                  drifting off to the far edge of a 1440px container. */}
              <div className="max-w-[760px]">
                <h3 className="text-[clamp(19px,2vw,26px)] leading-tight text-bone">
                  {entry.title}
                </h3>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                  <MonoLabel tone="dim" size="sm" className="normal-case tracking-[0.05em]">
                    {entry.org}
                  </MonoLabel>
                  <MonoLabel tone="amber" size="sm" strong>
                    {entry.score}
                  </MonoLabel>
                </div>
              </div>
            </AuditEntry>
          ))}

          <li className="relative pl-6 md:pl-[142px]">
            <span className="mono mono-sm mono-strong border border-mint px-2.5 py-1 text-mint">
              {leadership.privilege}
            </span>
          </li>

          <AuditEntry period={leadership.period} elevated>
            <h3 className="text-[clamp(19px,2vw,26px)] leading-tight text-bone">
              {leadership.title}
            </h3>
            <MonoLabel tone="dim" size="sm" className="mt-3 block normal-case tracking-[0.05em]">
              {leadership.org}
            </MonoLabel>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-12">
              <ul className="flex flex-col gap-4 lg:col-span-7">
                {leadership.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-4">
                    <span aria-hidden="true" className="mono mono-sm mt-[7px] shrink-0 text-amber">
                      —
                    </span>
                    <p className="prose-vault text-[16px] md:text-[17px]">{richText(bullet)}</p>
                  </li>
                ))}
              </ul>

              <div className="lg:col-span-5">
                <Counter
                  to={leadership.metric.to}
                  suffix={leadership.metric.suffix}
                  caption={leadership.metric.caption}
                  note={leadership.metric.note}
                  srText="Flagship events drew 500 or more participants each: the VR Experience and the ML Project Expo, both run during VTAPP."
                  size="lg"
                />
              </div>
            </div>
          </AuditEntry>
        </ol>
      </div>
    </section>
  );
}
