import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerGsap } from "./lib/gsap.js";
import App from "./App.jsx";
import "./styles/globals.css";

// Plugins and the named eases must exist before any component effect creates a
// ScrollTrigger, so this runs at module scope rather than inside a component.
registerGsap();

// The load sequence is an identity challenge — it only makes sense from the top.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
