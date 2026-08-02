import { useEffect, useRef, useState } from "react";
import { useClearance } from "../../hooks/useScrollClearance.jsx";
import { scrollToTarget } from "../../hooks/useLenis.js";
import { sections } from "../../data/profile.js";

/**
 * No navbar. A fixed left-edge rail of the eight auth-flow paths, set vertically
 * in 10px mono, with a filled amber square that slides to the active section.
 *
 * ≥1280px the paths are legible in full. 1024–1279px they collapse to tick
 * marks — the label stays in the accessibility tree either way.
 *
 * Below 1024px this does not render at all; the section list lives in the mobile
 * HUD instead, which is the only fixed chrome that width can afford.
 */
export function SideRail() {
  const { activeIndex } = useClearance();
  const itemRefs = useRef([]);
  const [markerY, setMarkerY] = useState(0);

  useEffect(() => {
    const item = itemRefs.current[activeIndex];
    if (!item) return;
    setMarkerY(item.offsetTop + item.offsetHeight / 2 - 3);
  }, [activeIndex]);

  return (
    <nav
      aria-label="Sections"
      className="fixed left-0 top-1/2 z-[95] hidden -translate-y-1/2 lg:block"
    >
      <div className="relative pl-5 xl:pl-6">
        <span
          aria-hidden="true"
          className="absolute left-5 top-0 h-1.5 w-1.5 bg-amber transition-transform duration-520 ease-instrument xl:left-6"
          style={{ transform: `translateY(${markerY}px)` }}
        />

        <ul className="ml-4 flex flex-col items-start gap-5">
          {sections.map((section, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={section.id}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
              >
                <button
                  type="button"
                  onClick={() => scrollToTarget(`#${section.id}`)}
                  aria-current={isActive ? "true" : undefined}
                  className="flex items-center"
                >
                  {/* Collapsed state: a tick per section. */}
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-320 ease-instrument xl:hidden ${
                      isActive ? "w-5 bg-amber" : "w-2.5 bg-etch"
                    }`}
                  />
                  <span
                    className={`mono mono-sm hidden transition-colors duration-320 xl:inline ${
                      isActive ? "text-amber" : "text-bone-dim hover:text-bone"
                    }`}
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {section.path}
                  </span>
                  <span className="visually-hidden xl:hidden">{section.path}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
