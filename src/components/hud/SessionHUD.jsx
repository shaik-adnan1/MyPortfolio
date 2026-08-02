import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "../../lib/gsap.js";
import { useClearance } from "../../hooks/useScrollClearance.jsx";
import { useReducedMotion } from "../../hooks/useReducedMotion.js";
import { scrollToTarget } from "../../hooks/useLenis.js";
import { sections, MAX_CLEARANCE } from "../../data/profile.js";
import { CornerBrackets } from "../ui/CornerBrackets.jsx";

/* ═══════════════════════════════════════════════════════════════════════════
   THE SIGNATURE ELEMENT

   A live session readout. Token mutates, TTL burns down, scope follows the
   section you are reading, and clearance escalates L0 → L8 as you scroll.

   ACCESSIBILITY NOTE — a considered deviation from the brief.
   The brief says the whole HUD is aria-hidden. Taken literally that puts a
   focusable <button> inside an aria-hidden subtree, which is a WCAG failure and
   would cost the Accessibility-100 target the same brief asks for. So: every
   readout string here is aria-hidden (nobody wants a mutating hex token read
   aloud), while the collapse control stays a real, labelled, focusable button.
   Actual progress is announced from the live region in ClearanceProvider.
   ═══════════════════════════════════════════════════════════════════════════ */

const TOKEN_PREFIX = "eyJhbG";
const TTL_SECONDS = 15 * 60;
const HEX = "0123456789abcdef";

function randomHex(length) {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += HEX[Math.floor(Math.random() * HEX.length)];
  }
  return out;
}

/** Last 8 chars re-randomise while scrolling, throttled to ~8fps so it reads
 *  as live telemetry rather than a strobe. */
function useMutatingToken(enabled) {
  const [suffix, setSuffix] = useState(() => randomHex(8));

  useEffect(() => {
    if (!enabled) return undefined;

    let last = 0;
    const onScroll = () => {
      const now = performance.now();
      if (now - last < 125) return;
      last = now;
      setSuffix(randomHex(8));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled]);

  return suffix;
}

/** Session TTL. Renews itself at zero rather than sitting dead at 00:00:00. */
function useTtl() {
  const [remaining, setRemaining] = useState(TTL_SECONDS);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((value) => (value <= 1 ? TTL_SECONDS : value - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours = String(Math.floor(remaining / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

/** Retypes the scope string whenever it changes. */
function useTypedText(text, enabled) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!enabled) {
      setShown(text);
      return undefined;
    }

    let index = 0;
    setShown("");
    const id = window.setInterval(() => {
      index += 1;
      setShown(text.slice(0, index));
      if (index >= text.length) window.clearInterval(id);
    }, 22);

    return () => window.clearInterval(id);
  }, [text, enabled]);

  return shown;
}

/** Fires for 120ms whenever clearance goes up. Never on the way back down. */
function useGrantFlash(clearance, enabled) {
  const [flashing, setFlashing] = useState(false);
  const previous = useRef(clearance);

  useEffect(() => {
    const rose = clearance > previous.current;
    previous.current = clearance;
    if (!rose || !enabled) return undefined;

    setFlashing(true);
    const id = window.setTimeout(() => setFlashing(false), 120);
    return () => window.clearTimeout(id);
  }, [clearance, enabled]);

  return flashing;
}

/* ── Sub-components ──────────────────────────────────────────────────────── */

export function ClearanceBar({ clearance, flashing, full = false }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2">
      <span className="mono mono-sm shrink-0 text-bone-dim">CLEARANCE</span>
      <div className="flex flex-1 gap-[3px]">
        {Array.from({ length: MAX_CLEARANCE }, (_, index) => {
          const filled = index < clearance;
          const isNewest = flashing && index === clearance - 1;
          return (
            <span
              key={index}
              className={`h-[9px] flex-1 transition-colors duration-120 ease-snap ${
                isNewest ? "bg-mint" : filled ? "bg-amber" : "bg-etch"
              }`}
            />
          );
        })}
      </div>
      <span
        className={`mono mono-sm mono-strong shrink-0 tabular-nums ${
          full ? "text-mint" : "text-amber"
        }`}
      >
        L{clearance}/{MAX_CLEARANCE}
      </span>
    </div>
  );
}

function Readout({ token, ttl, scope, clearance, flashing }) {
  return (
    <div className="flex flex-col gap-[7px] md:flex-row md:items-center md:gap-7 lg:flex-col lg:items-stretch lg:gap-[7px]">
      <Row label="TOKEN">
        <span className="text-bone">{TOKEN_PREFIX}</span>
        <span className="text-bone-dim">…</span>
        <span className="text-amber">{token}</span>
      </Row>
      <Row label="TTL">
        <span className="tabular-nums text-bone">{ttl}</span>
      </Row>
      <Row label="SCOPE" className="min-w-0">
        <span className="truncate text-mint">{scope}</span>
        <span className="ml-px inline-block w-[5px] animate-pulse bg-mint text-transparent">
          &nbsp;
        </span>
      </Row>

      <span aria-hidden="true" className="hairline my-1 hidden lg:block" />

      <div className="md:min-w-[190px] md:flex-1 lg:flex-none">
        <ClearanceBar clearance={clearance} flashing={flashing} />
      </div>
    </div>
  );
}

function Row({ label, children, className = "" }) {
  return (
    <p aria-hidden="true" className={`mono mono-sm flex items-center gap-2 ${className}`}>
      <span className="w-[52px] shrink-0 text-bone-dim">{label}</span>
      <span className="flex min-w-0 items-center normal-case tracking-[0.05em]">{children}</span>
    </p>
  );
}

/* ── The HUD ─────────────────────────────────────────────────────────────── */

export function SessionHUD() {
  const {
    clearance,
    scope,
    collapsed,
    toggleCollapsed,
    hudRevealed,
    docked,
  } = useClearance();

  const reduce = useReducedMotion();
  const hudRef = useRef(null);
  const baseRect = useRef(null);

  const token = useMutatingToken(!reduce);
  const ttl = useTtl();
  const typedScope = useTypedText(scope, !reduce);
  const flashing = useGrantFlash(clearance, !reduce);

  /* Arrival — the last beat of the load sequence. */
  useEffect(() => {
    const hud = hudRef.current;
    if (!hud || !hudRevealed) return;

    if (reduce) {
      gsap.set(hud, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      hud,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.52, ease: "instrument" },
    );
  }, [hudRevealed, reduce]);

  /*
    The payoff: at /handshake the HUD leaves its corner, flies to the centre of
    the closing panel and hands off to the inline readout there.

    Position is re-read every frame while docked because the target scrolls; the
    tween is a quickTo, so a moving destination is followed smoothly instead of
    being chased with a new tween each frame. Scale is clamped so the panel grows
    without the type visibly distorting.
  */
  useEffect(() => {
    const hud = hudRef.current;
    if (!hud) return undefined;

    const dock = document.getElementById("hud-dock");
    const inline = document.getElementById("hud-dock-inline");
    if (!dock || !inline) return undefined;

    const measureBase = () => {
      const previous = hud.style.transform;
      hud.style.transform = "none";
      baseRect.current = hud.getBoundingClientRect();
      hud.style.transform = previous;
    };

    measureBase();

    if (reduce || window.innerWidth < 1024) {
      // No flight. The inline readout simply is the readout down here.
      gsap.set(inline, { opacity: docked ? 1 : 0 });
      gsap.set(hud, { opacity: docked ? 0 : 1, x: 0, y: 0, scale: 1 });
      return undefined;
    }

    const xTo = gsap.quickTo(hud, "x", { duration: 0.9, ease: "instrument" });
    const yTo = gsap.quickTo(hud, "y", { duration: 0.9, ease: "instrument" });
    const scaleTo = gsap.quickTo(hud, "scale", { duration: 0.9, ease: "instrument" });

    let frame = 0;

    const follow = () => {
      const base = baseRect.current;
      const target = dock.getBoundingClientRect();
      if (base && target.width) {
        const scale = Math.min(1.4, Math.max(1, target.width / base.width));
        xTo(target.left + target.width / 2 - (base.left + base.width / 2));
        yTo(target.top + target.height / 2 - (base.top + base.height / 2));
        scaleTo(scale);
      }
      frame = requestAnimationFrame(follow);
    };

    let handoff;

    if (docked) {
      frame = requestAnimationFrame(follow);
      // Cross-fade at the end of the flight, not during it.
      handoff = gsap.timeline({ delay: 0.62 });
      handoff.to(hud, { opacity: 0, duration: 0.24, ease: "none" });
      handoff.to(inline, { opacity: 1, duration: 0.3, ease: "none" }, "<");
    } else {
      handoff = gsap.timeline();
      handoff.to(inline, { opacity: 0, duration: 0.2, ease: "none" });
      handoff.to(hud, { opacity: 1, duration: 0.24, ease: "none" }, "<");
      handoff.to(hud, { x: 0, y: 0, scale: 1, duration: 0.9, ease: "instrument" }, "<");
    }

    const onResize = () => measureBase();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      handoff?.kill();
      window.removeEventListener("resize", onResize);
    };
  }, [docked, reduce]);

  return (
    <>
      <MobileHUD clearance={clearance} scope={typedScope} ttl={ttl} token={token} />

      <div
        ref={hudRef}
        data-hud
        style={{ opacity: hudRevealed ? undefined : 0 }}
        className="fixed inset-x-0 top-0 z-[100] hidden md:block lg:inset-x-auto lg:bottom-7 lg:right-7 lg:top-auto lg:w-[280px]"
      >
        <AnimatePresence initial={false} mode="wait">
          {collapsed ? (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.18, ease: [0.65, 0, 0.35, 1] }}
              className="flex justify-end px-6 py-3 lg:p-0"
            >
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-label={`Session readout, clearance level ${clearance} of ${MAX_CLEARANCE}. Expand.`}
                className="grid h-10 w-10 place-items-center rounded-full bg-amber shadow-[0_0_0_1px_var(--color-amber),0_0_24px_-4px_var(--color-amber)]"
              >
                <span aria-hidden="true" className="mono mono-sm mono-strong text-vault">
                  L{clearance}
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.65, 0, 0.35, 1] }}
              className="relative border-b border-etch bg-panel px-6 py-3 lg:border lg:px-4 lg:py-3.5"
            >
              <CornerBrackets tone="etch" />

              <div className="mb-2.5 flex items-center justify-between gap-4 lg:mb-3">
                <span aria-hidden="true" className="mono mono-sm mono-strong text-bone">
                  SESSION
                </span>
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  aria-label="Collapse session readout"
                  className="mono mono-sm text-bone-dim transition-colors duration-180 hover:text-amber"
                >
                  <span aria-hidden="true">[ — ]</span>
                </button>
              </div>

              <Readout
                token={token}
                ttl={ttl}
                scope={typedScope}
                clearance={clearance}
                flashing={flashing}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ── Mobile: a 4px amber rule and a tappable clearance chip ──────────────── */

function MobileHUD({ clearance, scope, ttl, token }) {
  const [open, setOpen] = useState(false);
  const { active } = useClearance();

  return (
    <div data-hud className="fixed inset-x-0 top-0 z-[100] md:hidden">
      {/* The only scroll-progress bar on the site, and only at this width,
          where a HUD panel cannot earn its space. */}
      <div aria-hidden="true" className="h-[4px] w-full bg-etch">
        <div
          className="h-full origin-left bg-amber transition-transform duration-520 ease-instrument"
          style={{ transform: `scaleX(${clearance / MAX_CLEARANCE})` }}
        />
      </div>

      <div className="flex justify-end px-5 pt-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={`Clearance level ${clearance} of ${MAX_CLEARANCE}. ${open ? "Hide" : "Show"} session detail and section list.`}
          className="flex items-center gap-2 border border-etch bg-panel px-2.5 py-1.5"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-amber" />
          <span aria-hidden="true" className="mono mono-sm mono-strong tabular-nums text-amber">
            L{clearance}/{MAX_CLEARANCE}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.65, 0, 0.35, 1] }}
            className="mx-5 mt-2 border border-etch bg-panel px-4 py-3.5"
          >
            <Readout
              token={token}
              ttl={ttl}
              scope={scope}
              clearance={clearance}
              flashing={false}
            />

            <span aria-hidden="true" className="hairline my-3 block" />

            <nav aria-label="Sections">
              <ul className="grid grid-cols-2 gap-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        scrollToTarget(`#${section.id}`);
                      }}
                      className={`mono mono-sm ${
                        section.id === active.id ? "text-amber" : "text-bone-dim"
                      }`}
                    >
                      {section.path}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
