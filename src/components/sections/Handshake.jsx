import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "../../lib/gsap.js";
import { useClearance } from "../../hooks/useScrollClearance.jsx";
import { useStaggerReveal } from "../../hooks/useSplitReveal.js";
import { useMagnetic } from "../ui/Cursor.jsx";
import { ClearanceBar } from "../hud/SessionHUD.jsx";
import { contact, resumeHref, getSection, MAX_CLEARANCE } from "../../data/profile.js";
import { MonoLabel } from "../ui/MonoLabel.jsx";
import { CornerBrackets } from "../ui/CornerBrackets.jsx";

/**
 * The async Clipboard API needs a secure context. Served over plain http — a LAN
 * IP during a demo, say — it simply is not there, and an await on it rejects.
 * Falling back to a throwaway textarea keeps copy working, and only a genuine
 * success is allowed to flip the row to COPIED.
 *
 * @param {string} text
 * @returns {Promise<boolean>}
 */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall through */
    }
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "0";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
}

function ContactRow({ row }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const ok = await copyText(row.value);
    if (!ok) return; // The value stays selectable on the page either way.
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <li
      className={`flex items-center gap-4 border-b border-etch py-4 transition-colors duration-180 first:border-t ${
        copied ? "bg-mint/5" : ""
      }`}
    >
      {row.copyable ? (
        <button
          type="button"
          onClick={copy}
          className="group flex min-w-0 flex-1 items-center gap-4 text-left md:gap-8"
        >
          <MonoLabel
            tone={copied ? "mint" : "dim"}
            size="sm"
            className="w-[74px] shrink-0 md:w-[96px]"
          >
            {copied ? "COPIED" : row.label}
          </MonoLabel>
          {/* Wraps rather than truncates: a recruiter on a phone should be able
              to read the whole handle, not just the first 20 characters. */}
          <span
            className={`mono min-w-0 break-words normal-case tracking-[0.05em] transition-colors duration-180 ${
              copied ? "text-mint" : "text-bone group-hover:text-amber"
            }`}
          >
            {row.value}
          </span>
        </button>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-4 md:gap-8">
          <MonoLabel tone="dim" size="sm" className="w-[74px] shrink-0 md:w-[96px]">
            {row.label}
          </MonoLabel>
          <span className="mono normal-case tracking-[0.05em] text-bone">{row.value}</span>
        </div>
      )}

      {row.href && (
        <a
          href={row.href}
          {...(row.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          className="mono mono-sm shrink-0 text-bone-dim transition-colors duration-180 hover:text-amber"
        >
          OPEN <span aria-hidden="true">↗</span>
          <span className="visually-hidden"> {row.label} in a new tab</span>
        </a>
      )}
    </li>
  );
}

export function Handshake() {
  const section = getSection("handshake");
  const { clearance, setDocked } = useClearance();
  const rootRef = useRef(null);
  const ctaRef = useRef(null);

  useStaggerReveal(rootRef, "[data-reveal]", { start: "top 62%", y: 22 });
  useMagnetic(ctaRef);

  // Hands the HUD off from its corner into this panel — and takes it back if the
  // visitor scrolls away.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 55%",
      end: "bottom bottom",
      onEnter: () => setDocked(true),
      onEnterBack: () => setDocked(true),
      onLeaveBack: () => setDocked(false),
    });

    return () => {
      trigger.kill();
      setDocked(false);
    };
  }, [setDocked]);

  const full = clearance >= MAX_CLEARANCE;

  return (
    <>
      <section
        ref={rootRef}
        id={section.id}
        aria-labelledby="handshake-title"
        className="shell flex min-h-svh flex-col items-center justify-center py-32 text-center"
      >
        <MonoLabel tone="amber" strong className="mb-10 block" data-reveal>
          {section.path}
        </MonoLabel>

        {/* The HUD's destination. It flies here, then hands off to this readout. */}
        <div id="hud-dock" className="w-full max-w-[460px]">
          <div
            id="hud-dock-inline"
            className="relative border border-etch bg-panel px-4 py-3.5 opacity-0"
          >
            <CornerBrackets tone={full ? "mint" : "amber"} />
            <ClearanceBar clearance={clearance} flashing={false} full={full} />
            <p aria-hidden="true" className="mono mono-sm mt-3 text-mint">
              {full ? "FULL ACCESS GRANTED" : "ACCESS IN PROGRESS"}
            </p>
          </div>
        </div>

        <h2
          id="handshake-title"
          data-reveal
          className="mt-14 text-[clamp(38px,8.5vw,124px)] leading-[0.9] text-bone"
        >
          Let&rsquo;s open a session
        </h2>

        <p data-reveal className="mono mono-lg mt-8 max-w-[46ch] text-bone-dim">
          Available for senior full stack and platform engineering roles.
        </p>

        <ul data-reveal className="mt-16 w-full max-w-[720px] text-left">
          {contact.map((row) => (
            <ContactRow key={row.label} row={row} />
          ))}
        </ul>

        <div data-reveal className="mt-14">
          <a
            ref={ctaRef}
            href={resumeHref}
            download
            className="group relative inline-flex items-center gap-4 border border-amber px-8 py-5 transition-colors duration-180 ease-snap hover:bg-amber"
          >
            <span className="mono mono-strong text-amber transition-colors duration-180 group-hover:text-vault">
              DOWNLOAD RESUME
            </span>
            <span
              aria-hidden="true"
              className="mono mono-sm text-amber transition-colors duration-180 group-hover:text-vault"
            >
              ↓ PDF
            </span>
          </a>
        </div>
      </section>

      <footer className="shell border-t border-etch py-8">
        <p className="mono mono-sm text-center text-bone-dim">
          SESSION TERMINATED · © {new Date().getFullYear()} YOUSUF ADNAN SK. · BUILT WITH REACT +
          VITE
        </p>
      </footer>
    </>
  );
}
