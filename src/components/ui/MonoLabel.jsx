import { useRef } from "react";
import { useStaggerReveal } from "../../hooks/useSplitReveal.js";

/**
 * Every piece of metadata on this page routes through here.
 *
 * @param {{ children: React.ReactNode, tone?: 'bone'|'dim'|'amber'|'mint'|'copper'|'deny',
 *   size?: 'sm'|'base'|'lg', strong?: boolean, className?: string, as?: any }} props
 */
export function MonoLabel({
  children,
  tone = "dim",
  size = "base",
  strong = false,
  className = "",
  as: Tag = "span",
  ...rest
}) {
  const tones = {
    bone: "text-bone",
    dim: "text-bone-dim",
    amber: "text-amber",
    mint: "text-mint",
    // copper fails AA at 3.80:1 — never used for text, only rules and borders.
    copper: "text-copper",
    deny: "text-deny",
  };
  const sizes = { sm: "mono-sm", base: "", lg: "mono-lg" };

  return (
    <Tag
      className={`mono ${sizes[size]} ${strong ? "mono-strong" : ""} ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * The section header. Carries the auth-flow path, the themed section name, the
 * plain-English name a recruiter is actually scanning for, and the clearance
 * level this section grants.
 *
 * @param {{ section: import('../../data/profile.js').SectionMeta }} props
 */
export function SectionHeader({ section }) {
  const ref = useRef(null);
  useStaggerReveal(ref, "[data-reveal]", { start: "top 85%", y: 14 });

  return (
    <header ref={ref} className="mb-14 md:mb-20">
      <div data-reveal className="flex items-center gap-4 md:gap-6">
        <MonoLabel tone="amber" strong>
          {section.path}
        </MonoLabel>
        <span aria-hidden="true" className="hairline flex-1" />
        <MonoLabel tone="dim" size="sm" className="hidden sm:inline">
          {section.event}
        </MonoLabel>
        <MonoLabel tone="dim" size="sm" aria-hidden="true">
          L{section.level}
        </MonoLabel>
      </div>

      <div
        data-reveal
        className="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"
      >
        <h2
          id={`${section.id}-title`}
          className="text-[clamp(30px,5.2vw,68px)] text-bone"
        >
          {section.title}
        </h2>
        <MonoLabel tone="dim" size="sm">
          {section.plain}
        </MonoLabel>
      </div>
    </header>
  );
}
