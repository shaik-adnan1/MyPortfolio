import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ScrollTrigger } from "../lib/gsap.js";
import { sections, MAX_CLEARANCE } from "../data/profile.js";

/**
 * The session state machine.
 *
 * Clearance tracks the section currently holding the viewport centre, so the
 * readout stays live in both directions — scrolling down escalates privilege,
 * scrolling back up narrows the scope. Only an *increase* fires the celebration
 * (mint flash + scope retype); coming back down is silent, the way a session
 * downgrade should be.
 *
 * L0 is the unauthenticated state. L1 is not granted by arriving at the hero —
 * it is granted by the hero's UNVERIFIED → VERIFIED flip. You have to be
 * authenticated before you have any clearance at all.
 */

const ClearanceContext = createContext(null);

const COLLAPSE_KEY = "clearance:hud-collapsed";

function readCollapsed() {
  try {
    return window.localStorage.getItem(COLLAPSE_KEY) === "1";
  } catch {
    return false;
  }
}

export function ClearanceProvider({ children }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [authenticated, setAuthenticated] = useState(false);
  const [hudRevealed, setHudRevealed] = useState(false);
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [docked, setDocked] = useState(false);

  const active = sections[activeIndex] ?? sections[0];
  const clearance = authenticated ? active.level : 0;

  // Previous value, for detecting increments without re-rendering on every read.
  const previousClearance = useRef(0);
  const didIncrement = clearance > previousClearance.current;
  useEffect(() => {
    previousClearance.current = clearance;
  }, [clearance]);

  const authenticate = useCallback(() => setAuthenticated(true), []);

  // The hero's load sequence calls this at its final beat, so the HUD arrives
  // as the last event of the boot rather than competing with the name resolve.
  const revealHud = useCallback(() => setHudRevealed(true), []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        /* private mode — the toggle simply will not persist */
      }
      return next;
    });
  }, []);

  // One trigger per section: whichever section owns the viewport centre is the
  // active one. Contiguous sections make this unambiguous at every scroll offset.
  useEffect(() => {
    const triggers = sections
      .map((section, index) => {
        const element = document.getElementById(section.id);
        if (!element) return null;

        return ScrollTrigger.create({
          trigger: element,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(index);
          },
        });
      })
      .filter(Boolean);

    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  const value = useMemo(
    () => ({
      clearance,
      maxClearance: MAX_CLEARANCE,
      activeIndex,
      active,
      scope: authenticated ? active.scope : "none",
      event: authenticated ? active.event : "AWAITING CHALLENGE",
      authenticated,
      authenticate,
      hudRevealed,
      revealHud,
      didIncrement,
      collapsed,
      toggleCollapsed,
      docked,
      setDocked,
    }),
    [
      clearance,
      activeIndex,
      active,
      authenticated,
      authenticate,
      hudRevealed,
      revealHud,
      didIncrement,
      collapsed,
      toggleCollapsed,
      docked,
    ],
  );

  return (
    <ClearanceContext.Provider value={value}>
      {children}
      {/*
        The HUD itself is aria-hidden decoration. This is the accessible
        equivalent: the same progress information, announced politely, without
        the visual noise of a mutating token.
      */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {`Clearance level ${clearance} of ${MAX_CLEARANCE}. Section: ${active.title}.`}
      </p>
    </ClearanceContext.Provider>
  );
}

export function useClearance() {
  const context = useContext(ClearanceContext);
  if (!context) {
    throw new Error("useClearance must be used inside <ClearanceProvider>");
  }
  return context;
}
