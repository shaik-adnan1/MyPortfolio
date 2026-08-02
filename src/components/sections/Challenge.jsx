import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap.js";
import { useClearance } from "../../hooks/useScrollClearance.jsx";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { scrollToTarget } from "../../hooks/useLenis.js";
import { profile, contact, getSection } from "../../data/profile.js";
import { MonoLabel } from "../ui/MonoLabel.jsx";

const INTRO_KEY = "clearance:intro-played";
const HEX = "0123456789ABCDEF";

function introAlreadyPlayed() {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroPlayed() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* private mode — the sequence will simply run again next navigation */
  }
}

/**
 * Each display character carries a hidden mono hex twin, absolutely positioned
 * so it contributes nothing to layout. The name therefore occupies its final
 * box from the very first frame — the scramble resolves inside fixed geometry
 * and contributes exactly zero to CLS.
 *
 * The twin ships empty and is emptied again the moment its character resolves,
 * so `h1.textContent` is only ever "YOUSUF ADNAN SK." — crawlers, copy-paste and
 * the accessibility tree never see interleaved hex.
 */
function ScrambleChar({ char }) {
  if (char === " ") return <span className="inline-block w-[0.28em]">&nbsp;</span>;

  return (
    <span className="relative inline-block">
      <span data-real style={{ opacity: 0 }}>
        {char}
      </span>
      <span
        data-hex
        aria-hidden="true"
        className="mono absolute inset-0 grid place-items-center text-[0.26em] text-amber"
      />
    </span>
  );
}

export function Challenge() {
  const section = getSection("challenge");
  const reduce = useReducedMotion();
  const { authenticate, revealHud } = useClearance();

  const rootRef = useRef(null);
  const hairlineRef = useRef(null);
  const headingRef = useRef(null);
  const revealRef = useRef(null);
  const timelineRef = useRef(null);

  const [verified, setVerified] = useState(false);
  const [showSkip, setShowSkip] = useState(false);

  // Decided once, before first paint, so the H1 never flashes the resolved name
  // and then scrambles it.
  const [runIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    return !reduced && !introAlreadyPlayed();
  });

  useEffect(() => {
    const root = rootRef.current;
    const heading = headingRef.current;
    if (!root || !heading) return undefined;

    const realChars = heading.querySelectorAll("[data-real]");
    const hexChars = heading.querySelectorAll("[data-hex]");
    const gridLines = document.querySelector("[data-grid-lines]");
    const revealTargets = revealRef.current?.querySelectorAll("[data-reveal]") ?? [];

    /* ── Bypass: reduced motion, or the sequence already ran this session ── */
    if (!runIntro) {
      gsap.set(realChars, { opacity: 1 });
      gsap.set(hexChars, { opacity: 0 });
      gsap.set(revealTargets, { opacity: 1, yPercent: 0 });
      gsap.set(hairlineRef.current, { scaleX: 0, opacity: 0 });
      if (gridLines) gsap.set(gridLines, { opacity: 0.06 });
      setVerified(true);
      authenticate();
      revealHud();
      return undefined;
    }

    setShowSkip(true);
    gsap.set(hairlineRef.current, { scaleX: 0, transformOrigin: "center center" });
    gsap.set(revealTargets, { opacity: 0, yPercent: 100 });

    let churn = 0;
    let churnLast = 0;
    const resolved = new Set();

    /* Step 3 — hex churn until each character's turn arrives. */
    const startScramble = () => {
      const startedAt = performance.now();
      const RESOLVE_BASE = 450;
      const PER_CHAR = 30;

      const tick = (now) => {
        const elapsed = now - startedAt;

        if (now - churnLast > 55) {
          churnLast = now;
          hexChars.forEach((node, index) => {
            if (resolved.has(index)) return;
            node.textContent = HEX[Math.floor(Math.random() * HEX.length)];
          });
        }

        hexChars.forEach((node, index) => {
          if (resolved.has(index)) return;
          if (elapsed < RESOLVE_BASE + index * PER_CHAR) return;

          resolved.add(index);
          gsap.to(node, {
            opacity: 0,
            duration: 0.12,
            ease: "none",
            onComplete: () => {
              node.textContent = "";
            },
          });
          gsap.to(realChars[index], { opacity: 1, duration: 0.18, ease: "snap" });
        });

        if (resolved.size < hexChars.length) {
          churn = requestAnimationFrame(tick);
        }
      };

      churn = requestAnimationFrame(tick);
    };

    const finishScramble = () => {
      cancelAnimationFrame(churn);
      hexChars.forEach((node, index) => {
        resolved.add(index);
        node.textContent = "";
      });
      gsap.set(hexChars, { opacity: 0 });
      gsap.set(realChars, { opacity: 1 });
    };

    const timeline = gsap.timeline({
      onComplete: () => {
        markIntroPlayed();
        setShowSkip(false);
      },
    });
    timelineRef.current = { timeline, finishScramble };

    // 0.0s — a single amber hairline draws across the viewport centre.
    timeline.to(hairlineRef.current, {
      scaleX: 1,
      duration: 0.4,
      ease: "instrument",
    });

    // 0.4s — it splits into the grid: 12 column rules, 6%, there for good.
    timeline.to(hairlineRef.current, { opacity: 0, duration: 0.4, ease: "none" }, 0.4);
    if (gridLines) {
      timeline.to(gridLines, { opacity: 0.06, duration: 0.4, ease: "instrument" }, 0.4);
    }

    // 0.6s — the name resolves out of hex.
    timeline.call(startScramble, null, 0.6);

    // 1.3s — the one deny → mint moment on the entire page.
    timeline.call(
      () => {
        setVerified(true);
        authenticate();
      },
      null,
      1.3,
    );

    // 1.5s — subtitle and mono strip mask up from below.
    timeline.to(
      revealTargets,
      { opacity: 1, yPercent: 0, duration: 0.52, stagger: 0.05, ease: "instrument" },
      1.5,
    );

    // 1.7s — the HUD arrives last.
    timeline.call(revealHud, null, 1.7);

    return () => {
      cancelAnimationFrame(churn);
      timeline.kill();
      timelineRef.current = null;
    };
  }, [runIntro, authenticate, revealHud]);

  const skip = () => {
    const state = timelineRef.current;
    if (!state) return;
    state.finishScramble();
    state.timeline.progress(1);
  };

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby="challenge-title"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden pb-10 pt-28 md:pb-14 md:pt-32"
    >
      {/* Ambient: one slow amber drift behind the name. Nothing else moves. */}
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-amber) 8%, transparent) 0%, transparent 65%)",
          animation: "vault-drift 60s ease-in-out infinite",
        }}
      />

      {/* The hairline that becomes the grid. */}
      <div
        ref={hairlineRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 z-10 h-px w-full bg-amber"
      />

      {showSkip && (
        <button
          type="button"
          onClick={skip}
          className="absolute right-5 top-24 z-20 mono mono-sm border border-etch px-3 py-1.5 text-bone-dim transition-colors duration-180 hover:border-amber hover:text-amber md:right-10 md:top-28"
        >
          SKIP <span aria-hidden="true">↳</span>
        </button>
      )}

      <div className="shell w-full">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <MonoLabel tone="dim" size="sm">
            {profile.subject}
          </MonoLabel>
          <span
            className={`mono mono-sm mono-strong transition-colors duration-180 ease-snap ${
              verified ? "text-mint" : "text-deny"
            }`}
          >
            STATUS: {verified ? "VERIFIED" : "UNVERIFIED"}
          </span>
        </div>
      </div>

      <div className="shell w-full">
        <h1
          ref={headingRef}
          id="challenge-title"
          className="text-[clamp(48px,11vw,180px)] leading-[0.88] text-bone"
        >
          {/*
            nowrap is load-bearing: every character is its own inline-block, so
            without it the browser is free to break the name mid-word — "ADNA /
            N SK." at 375px. The 48px floor is what keeps that line inside a
            320px viewport once breaking is off.
          */}
          {profile.nameLines.map((line, lineIndex) => (
            <span key={lineIndex} className="block whitespace-nowrap">
              {Array.from(line).map((char, charIndex) => (
                <ScrambleChar key={`${lineIndex}-${charIndex}`} char={char} />
              ))}
            </span>
          ))}
        </h1>

        <div ref={revealRef} className="mt-10 md:mt-12">
          <div className="overflow-hidden">
            <p data-reveal>
              <MonoLabel tone="amber" size="lg" strong className="tracking-[0.22em]">
                {profile.role}
              </MonoLabel>
            </p>
          </div>

          <div className="mt-5 overflow-hidden">
            <p data-reveal className="prose-vault text-[clamp(17px,1.6vw,22px)] text-bone">
              {profile.positioning}
            </p>
          </div>

          <div className="mt-8 overflow-hidden">
            <ul data-reveal className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {profile.heroStrip.map((item, index) => (
                <li key={item} className="flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="h-3 w-px bg-etch" />
                  )}
                  <MonoLabel tone="dim" size="sm">
                    {item}
                  </MonoLabel>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/*
        Three tracks, not two: contact left, cue centre, and the right third left
        deliberately empty because that is where the fixed HUD lives on ≥1024px.
        A justify-between row would file the cue straight underneath it.
      */}
      <div className="shell grid w-full grid-cols-1 items-end gap-6 md:grid-cols-3">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {contact
            .filter((row) => row.href)
            .map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  className="mono mono-sm text-bone-dim underline-offset-[6px] transition-colors duration-180 hover:text-amber hover:underline hover:decoration-copper"
                >
                  {row.label}
                </a>
              </li>
            ))}
        </ul>

        <button
          type="button"
          onClick={() => scrollToTarget("#verify")}
          className="group mono mono-sm flex items-center gap-3 justify-self-start text-bone-dim transition-colors duration-180 hover:text-amber md:justify-self-center"
        >
          SCROLL TO AUTHENTICATE
          <span
            aria-hidden="true"
            className="inline-block h-8 w-px bg-etch transition-colors duration-180 group-hover:bg-amber"
          />
        </button>

        <div aria-hidden="true" className="hidden md:block" />
      </div>
    </section>
  );
}
