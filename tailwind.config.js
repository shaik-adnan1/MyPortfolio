/**
 * Tailwind CSS 4.
 *
 * The design tokens (color, type, easing, duration) do NOT live here — they are
 * declared with `@theme` in `src/styles/globals.css`, which is the v4 way and
 * keeps every token in one file next to the base layer that consumes them.
 *
 * This config exists only to pin content sources explicitly rather than relying
 * on v4's automatic source detection. It is wired in via `@config` at the top of
 * globals.css.
 */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
};
