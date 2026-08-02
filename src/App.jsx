import { useEffect } from "react";
import { ScrollTrigger } from "./lib/gsap.js";
import { ClearanceProvider } from "./hooks/useScrollClearance.jsx";
import { useReducedMotion } from "./hooks/useReducedMotion.js";
import { useLenis } from "./hooks/useLenis.js";

import { Grain, GridLines } from "./components/ui/Grain.jsx";
import { Cursor } from "./components/ui/Cursor.jsx";
import { SideRail } from "./components/nav/SideRail.jsx";
import { SessionHUD } from "./components/hud/SessionHUD.jsx";

import { Challenge } from "./components/sections/Challenge.jsx";
import { Verify } from "./components/sections/Verify.jsx";
import { Scopes } from "./components/sections/Scopes.jsx";
import { Claims } from "./components/sections/Claims.jsx";
import { Sessions } from "./components/sections/Sessions.jsx";
import { Resources } from "./components/sections/Resources.jsx";
import { Audit } from "./components/sections/Audit.jsx";
import { Handshake } from "./components/sections/Handshake.jsx";

export default function App() {
  const reduce = useReducedMotion();

  // Under reduced motion Lenis is never constructed; the page scrolls natively.
  useLenis(!reduce);

  useEffect(() => {
    // Webfont swap changes line counts, which changes every trigger position.
    const fonts = document.fonts?.ready ?? Promise.resolve();
    let raf = 0;
    fonts.then(() => {
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <ClearanceProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Grain />
      <GridLines />
      <Cursor />
      <SideRail />
      <SessionHUD />

      <main id="main" className="relative z-10">
        <Challenge />
        <Verify />
        <Scopes />
        <Claims />
        <Sessions />
        <Resources />
        <Audit />
        <Handshake />
      </main>
    </ClearanceProvider>
  );
}
