/**
 * Fixed film grain across the entire page.
 *
 * Rendered as a data-URI SVG so the browser rasterises the turbulence exactly
 * once and then tiles a bitmap — applying an feTurbulence filter to a live
 * full-screen element instead would re-run the filter on every paint.
 *
 * This is what stops the page reading as flat CSS. Non-negotiable.
 */
const NOISE =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.035] mix-blend-overlay"
      style={{ backgroundImage: `url("${NOISE}")`, backgroundRepeat: "repeat" }}
    />
  );
}

/**
 * The 12 column rules. Drawn during the load sequence, then left in place for
 * the whole page at 6% — the grid the layout is actually built on, made visible.
 *
 * The rules are drawn in --bone rather than --etch: --etch is already a
 * near-background hairline colour, so etch-at-6% resolves to nothing at all on
 * --vault. Bone at 6% lands on roughly the value --etch was reaching for and is
 * genuinely, faintly present — which is the point of showing the grid.
 */
export function GridLines() {
  return (
    <div
      aria-hidden="true"
      data-grid-lines
      className="pointer-events-none fixed inset-0 z-0 opacity-0"
    >
      <div className="shell grid h-full grid-cols-4 gap-x-6 md:grid-cols-8 xl:grid-cols-12">
        {Array.from({ length: 12 }, (_, index) => (
          <div
            key={index}
            data-grid-line
            className={`h-full w-px bg-bone ${
              index >= 8 ? "hidden xl:block" : index >= 4 ? "hidden md:block" : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
}
