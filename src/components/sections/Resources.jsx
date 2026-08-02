import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { richText } from "../../lib/richText.jsx";
import { resources } from "../../data/projects.js";
import { getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";
import { CornerBrackets } from "../ui/CornerBrackets.jsx";
import { ScopeChip } from "../ui/ScopeChip.jsx";
import { Counter } from "../ui/Counter.jsx";

/**
 * Header types in as though the resource is being fetched — 25ms per character,
 * once, on first reveal.
 */
function useTypedHeader(ref, text, enabled) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (!enabled) {
      node.textContent = text;
      return undefined;
    }

    node.textContent = "";
    let interval = 0;

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 82%",
      once: true,
      onEnter: () => {
        let index = 0;
        interval = window.setInterval(() => {
          index += 1;
          node.textContent = text.slice(0, index);
          if (index >= text.length) window.clearInterval(interval);
        }, 25);
      },
    });

    return () => {
      window.clearInterval(interval);
      trigger.kill();
      if (ref.current) ref.current.textContent = text;
    };
  }, [ref, text, enabled]);
}

function Responsibilities({ items }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-10 border-t border-etch pt-6">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex w-full items-center gap-3 text-left"
      >
        <span
          aria-hidden="true"
          className={`mono mono-sm text-amber transition-transform duration-180 ease-snap ${
            open ? "rotate-90" : ""
          }`}
        >
          ▸
        </span>
        <span className="mono mono-sm mono-strong text-bone transition-colors duration-180 group-hover:text-amber">
          RESPONSIBILITIES [{items.length}]
        </span>
        <span aria-hidden="true" className="hairline flex-1 transition-colors group-hover:bg-copper" />
        <span className="mono mono-sm text-bone-dim">{open ? "COLLAPSE" : "EXPAND"}</span>
      </button>

      {/*
        A mechanical toggle should snap, not glide — so this opens instantly and
        only the contents fade. It also keeps the page honest to the performance
        rule that nothing animates height.
      */}
      {open && (
        <ul className="mt-6 flex animate-[fade-in_180ms_linear] flex-col gap-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mono mono-sm mt-[3px] shrink-0 text-copper">
                ·
              </span>
              <span className="mono mono-sm leading-[1.75] text-bone-dim normal-case tracking-[0.04em]">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ResourcePanel({ resource }) {
  const reduce = useReducedMotion();
  const panelRef = useRef(null);
  const headerRef = useRef(null);
  const scanRef = useRef(null);

  const headerText = `${resource.index} — ${resource.title}`;
  useTypedHeader(headerRef, headerText, !reduce);

  useEffect(() => {
    const panel = panelRef.current;
    const scan = scanRef.current;
    if (!panel) return undefined;

    const bullets = panel.querySelectorAll("[data-bullet]");
    const chips = panel.querySelectorAll("[data-chip]");

    if (reduce) {
      if (scan) gsap.set(scan, { opacity: 0 });
      return undefined;
    }

    gsap.set(bullets, { opacity: 0, yPercent: 100 });
    gsap.set(chips, { opacity: 0, scale: 0.96, transformOrigin: "left center" });
    if (scan) gsap.set(scan, { opacity: 0, y: -180 });

    const timeline = gsap.timeline({ paused: true });

    timeline.to(bullets, {
      opacity: 1,
      yPercent: 0,
      duration: 0.6,
      stagger: 0.055,
      ease: "instrument",
    });

    timeline.to(
      chips,
      {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        stagger: 0.018,
        ease: "instrument",
        onComplete: () => gsap.set(chips, { clearProps: "opacity,transform" }),
      },
      ">-0.1",
    );

    // A single amber scanline crosses the panel exactly once. 6%, 700ms, never
    // repeated — it should register as a scan, not as decoration.
    if (scan) {
      timeline.set(scan, { opacity: 0.06 }, 0.1);
      timeline.to(scan, { y: () => panel.offsetHeight, duration: 0.7, ease: "none" }, 0.1);
      timeline.set(scan, { opacity: 0 });
    }

    const trigger = ScrollTrigger.create({
      trigger: panel,
      start: "top 78%",
      once: true,
      onEnter: () => timeline.play(),
    });

    return () => {
      trigger.kill();
      timeline.kill();
      gsap.set([...bullets, ...chips], { clearProps: "opacity,transform" });
    };
  }, [reduce]);

  return (
    <article
      ref={panelRef}
      className="relative overflow-hidden border border-etch bg-panel px-5 py-9 md:px-10 md:py-14"
    >
      <CornerBrackets tone="etch" />

      <div
        ref={scanRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[180px] opacity-0"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--color-amber) 55%, transparent 100%)",
        }}
      />

      <header className="border-b border-etch pb-7">
        <h3 className="flex items-start gap-3 text-[clamp(21px,2.5vw,34px)] leading-[1.15] text-bone">
          <span aria-hidden="true" className="mt-1 shrink-0 text-amber">
            ▸
          </span>
          {/* Static text for crawlers and no-JS; the typed copy replaces it. */}
          <span ref={headerRef}>{headerText}</span>
        </h3>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <MonoLabel tone="dim" size="sm">
            {resource.org}
          </MonoLabel>
          <span aria-hidden="true" className="h-3 w-px bg-etch" />
          <MonoLabel tone="dim" size="sm">
            {resource.period}
          </MonoLabel>
          {resource.role && (
            <>
              <span aria-hidden="true" className="h-3 w-px bg-etch" />
              <MonoLabel tone="amber" size="sm">
                {resource.role}
              </MonoLabel>
            </>
          )}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {resource.tags.map((tag) => (
            <li key={tag} className="mono mono-sm border border-copper px-2.5 py-1 text-bone-dim">
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MonoLabel tone="dim" size="sm" className="mb-4 block">
            WHAT IT IS
          </MonoLabel>
          <div className="overflow-hidden">
            <p data-bullet className="prose-vault text-[clamp(17px,1.5vw,21px)]">
              {resource.what}
            </p>
          </div>

          <MonoLabel tone="dim" size="sm" className="mb-4 mt-10 block">
            HIGHLIGHTS
          </MonoLabel>
          <ul className="flex flex-col gap-4">
            {resource.highlights.map((highlight) => (
              <li key={highlight} className="overflow-hidden">
                <div data-bullet className="flex gap-4">
                  <span aria-hidden="true" className="mono mono-sm mt-[7px] shrink-0 text-amber">
                    —
                  </span>
                  <p className="prose-vault text-[16px] md:text-[17px]">{richText(highlight)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          {resource.metric && (
            <div className="mb-10">
              <Counter
                to={resource.metric.to}
                suffix={resource.metric.suffix}
                range={resource.metric.range}
                caption={resource.metric.caption}
                note={resource.metric.note}
                srText={`Achieved a 25 to 30 percent improvement in API response times ${resource.metric.note}.`}
              />
            </div>
          )}

          <MonoLabel tone="dim" size="sm" className="mb-5 block">
            TECH STACK
          </MonoLabel>

          <div className="flex flex-col gap-5">
            {resource.stack.map((row) => (
              <div key={row.label}>
                <MonoLabel tone="amber" size="sm" strong className="mb-2.5 block">
                  {row.label}
                </MonoLabel>
                <ul className="flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <ScopeChip
                      key={`${row.label}-${item}`}
                      label={item}
                      group={`${resource.index} · ${row.label}`}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {resource.responsibilities && <Responsibilities items={resource.responsibilities} />}
    </article>
  );
}

export function Resources() {
  const section = getSection("resources");

  return (
    <section id={section.id} aria-labelledby="resources-title" className="shell section-rhythm">
      <SectionHeader section={section} />

      <div className="flex flex-col gap-8 md:gap-12">
        {resources.map((resource) => (
          <ResourcePanel key={resource.id} resource={resource} />
        ))}
      </div>
    </section>
  );
}
