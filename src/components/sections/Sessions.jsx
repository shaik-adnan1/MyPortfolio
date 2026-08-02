import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap.js";
import { sessions } from "../../data/experience.js";
import { getSection } from "../../data/profile.js";
import { SectionHeader, MonoLabel } from "../ui/MonoLabel.jsx";
import { CornerBrackets } from "../ui/CornerBrackets.jsx";

function LogRow({ label, children, dim = false }) {
  return (
    <div className="flex items-baseline gap-4 border-b border-etch py-2.5">
      <MonoLabel tone="dim" size="sm" className="w-[74px] shrink-0">
        {label}
      </MonoLabel>
      <span
        className={`mono mono-sm min-w-0 break-words normal-case tracking-[0.05em] ${
          dim ? "text-bone-dim" : "text-bone"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function SessionPanel({ session }) {
  const active = session.status === "ACTIVE";

  return (
    <article
      data-session
      className={`relative shrink-0 border border-etch bg-panel px-6 py-8 md:px-10 md:py-12 lg:w-[min(720px,64vw)] ${
        active ? "" : "opacity-90"
      }`}
    >
      <CornerBrackets tone={active ? "mint" : "etch"} />

      <div className="mb-8 flex items-center justify-between gap-6">
        <MonoLabel tone={active ? "amber" : "dim"} strong>
          {session.index}
        </MonoLabel>

        <span className="mono mono-sm flex items-center gap-2">
          {active ? (
            <>
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-mint" />
              <span className="text-mint">ACTIVE</span>
            </>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full border border-bone-dim"
              />
              <span className="text-bone-dim">EXPIRED</span>
            </>
          )}
        </span>
      </div>

      {/* Log header — travels at 1.0x with the track. */}
      <div data-log className="border-t border-etch">
        <LogRow label="ISSUER" dim={!active}>
          {session.issuer}
        </LogRow>
        <LogRow label="ROLE" dim={!active}>
          {session.role}
        </LogRow>
        <LogRow label="ISSUED" dim={!active}>
          {session.issued} · EXPIRES {session.expires} · STATUS {active ? "ACTIVE" : "EXPIRED"}
        </LogRow>
        <LogRow label="LOCATION" dim={!active}>
          {session.location}
        </LogRow>
      </div>

      {/* Role title — travels at 0.85x. Depth without a parallax cliché. */}
      <h3
        data-title
        className={`mt-10 text-[clamp(28px,4.4vw,60px)] leading-[0.94] ${
          active ? "text-bone" : "text-bone-dim"
        }`}
      >
        {session.role}
      </h3>

      <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-etch pt-5">
        <MonoLabel tone="dim" size="sm">
          HOLDS
        </MonoLabel>
        {session.resources.map((resource) => (
          <MonoLabel key={resource} tone={active ? "amber" : "dim"} size="sm" strong>
            {resource}
          </MonoLabel>
        ))}
        <MonoLabel tone="dim" size="sm">
          {session.resources.length === 1
            ? "· 1 PROTECTED RESOURCE"
            : `· ${session.resources.length} PROTECTED RESOURCES`}
        </MonoLabel>
      </div>
    </article>
  );
}

export function Sessions() {
  const section = getSection("sessions");
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const marker = markerRef.current;
    if (!pin || !track || !marker) return undefined;

    // Horizontal only where there is room for it, and only when motion is
    // welcome. Everywhere else the track is already a vertical stack in CSS and
    // this block simply never runs.
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(track, { x: () => -distance(), ease: "none" }, 0);

      // The big role titles lag the track at 0.85x.
      timeline.to(
        track.querySelectorAll("[data-title]"),
        { x: () => distance() * 0.15, ease: "none" },
        0,
      );

      timeline.to(
        marker,
        {
          x: () => (marker.parentElement?.offsetWidth ?? 0) - marker.offsetWidth,
          ease: "none",
        },
        0,
      );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
        gsap.set([track, marker, ...track.querySelectorAll("[data-title]")], {
          clearProps: "transform",
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id={section.id} aria-labelledby="sessions-title" className="relative pt-[120px] lg:pt-[180px]">
      <div className="shell">
        <SectionHeader section={section} />
      </div>

      <div
        ref={pinRef}
        className="relative pb-[120px] lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:pb-0"
      >
        <div className="shell lg:hidden">
          <MonoLabel tone="dim" size="sm" className="mb-6 block">
            ACCESS LOG · NEWEST FIRST
          </MonoLabel>
        </div>

        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-5 md:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-[5vw] lg:px-[72px]"
        >
          {sessions.map((session) => (
            <SessionPanel key={session.id} session={session} />
          ))}

          {/* End cap. Nothing invented — just the two facts already on the page. */}
          <div className="relative flex shrink-0 items-center justify-center border border-etch px-8 py-10 lg:w-[280px]">
            <CornerBrackets tone="etch" />
            <div className="flex flex-col items-center gap-3 text-center">
              <MonoLabel tone="dim" size="sm">
                END OF LOG
              </MonoLabel>
              <p className="font-display text-[38px] leading-none text-amber">2</p>
              <MonoLabel tone="dim" size="sm">
                SESSIONS · 3.5+ YRS
              </MonoLabel>
            </div>
          </div>
        </div>

        {/* Timeline rail — a thin amber marker sliding beneath the track. */}
        <div
          aria-hidden="true"
          className="mx-5 mt-10 hidden md:mx-10 lg:mx-[72px] lg:mt-16 lg:block"
        >
          <div className="relative h-px w-full bg-etch">
            <div ref={markerRef} className="absolute -top-px left-0 h-[3px] w-[80px] bg-amber" />
          </div>
          <div className="mt-3 flex justify-between">
            <MonoLabel tone="dim" size="sm">
              2023-01
            </MonoLabel>
            <MonoLabel tone="dim" size="sm">
              SCROLL TO TRAVERSE LOG
            </MonoLabel>
            <MonoLabel tone="dim" size="sm">
              PRESENT
            </MonoLabel>
          </div>
        </div>
      </div>
    </section>
  );
}
