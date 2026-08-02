import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Static SPA build. No SSR, no server runtime — `npm run build` emits a dist/
// folder that drops onto Netlify, Vercel static, Cloudflare Pages or GH Pages.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    cssTarget: "chrome100",
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        // Split the animation runtime out of the app chunk so the shell can
        // parse and paint the hero without waiting on GSAP.
        manualChunks: {
          motion: ["gsap", "gsap/ScrollTrigger", "lenis", "motion/react", "split-type"],
        },
      },
    },
  },
});
