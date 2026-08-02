import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { scopeGroups } from "../../data/skills.js";
import { getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";
import { ScopeChip } from "../ui/ScopeChip.jsx";

const ALL = "all";

export function Scopes() {
  const section = getSection("scopes");
  const reduce = useReducedMotion();
  const rootRef = useRef(null);

  const [filter, setFilter] = useState(ALL);
  const [granted, setGranted] = useState(() => new Set());

  /*
    Scopes are granted in sequence, group by group — a consent screen resolving,
    not a tag cloud appearing. Inline styles are cleared on completion so the
    filter's dimming (a class) takes back control of opacity afterwards.
  */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (reduce) {
      setGranted(new Set(scopeGroups.map((group) => group.id)));
      return undefined;
    }

    const allChips = root.querySelectorAll("[data-chip]");
    gsap.set(allChips, { opacity: 0, scale: 0.96, transformOrigin: "left center" });

    const timeline = gsap.timeline({ paused: true });
    let cursor = 0;

    scopeGroups.forEach((group) => {
      const chips = root.querySelectorAll(`[data-group="${group.id}"] [data-chip]`);
      if (!chips.length) return;

      timeline.to(
        chips,
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: "instrument",
          stagger: 0.018,
        },
        cursor,
      );

      cursor += chips.length * 0.018 + 0.12;

      timeline.call(
        () => setGranted((previous) => new Set(previous).add(group.id)),
        null,
        cursor,
      );
    });

    timeline.call(() => gsap.set(allChips, { clearProps: "opacity,transform,willChange" }));

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 72%",
      once: true,
      onEnter: () => timeline.play(),
    });

    return () => {
      trigger.kill();
      timeline.kill();
      gsap.set(allChips, { clearProps: "opacity,transform,willChange" });
    };
  }, [reduce]);

  const filters = [{ id: ALL, label: "ALL SCOPES" }].concat(
    scopeGroups.map((group) => ({ id: group.id, label: group.scope })),
  );

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby="scopes-title"
      className="shell section-rhythm"
    >
      <SectionHeader section={section} />

      {/* Filter bar. Dims, never removes — the grid must not reflow. */}
      <div className="mb-14 border-y border-etch py-3">
        <div className="-mx-1 flex items-center gap-1 overflow-x-auto pb-1">
          {filters.map((entry) => {
            const isActive = filter === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setFilter(entry.id)}
                aria-pressed={isActive}
                className={`mono mono-sm shrink-0 border px-3 py-1.5 transition-colors duration-180 ease-snap ${
                  isActive
                    ? "border-amber text-amber"
                    : "border-transparent text-bone-dim hover:border-etch hover:text-bone"
                }`}
              >
                {entry.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {scopeGroups.map((group) => {
          const dimmed = filter !== ALL && filter !== group.id;
          const isGranted = granted.has(group.id);

          return (
            <div key={group.id} data-group={group.id}>
              <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <MonoLabel tone={dimmed ? "dim" : "amber"} strong className="transition-colors duration-180">
                  {group.scope}
                </MonoLabel>

                {group.primary && (
                  <span className="mono mono-sm border border-copper px-2 py-0.5 text-bone">
                    PRIMARY
                  </span>
                )}

                <span aria-hidden="true" className="hairline min-w-8 flex-1" />

                <span
                  className={`mono mono-sm flex items-center gap-2 transition-opacity duration-180 ${
                    isGranted ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span aria-hidden="true" className="h-2 w-2 bg-mint" />
                  <span className="text-mint">GRANTED</span>
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <ScopeChip
                    key={`${group.id}-${item}`}
                    label={item}
                    group={group.scope}
                    dimmed={dimmed}
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
