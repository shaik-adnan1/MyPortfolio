/**
 * A granted scope. The leading `+` is a grant glyph, not decoration.
 *
 * Filtering desaturates rather than removes, so the grid never reflows and the
 * eye keeps its place — no layout jank when toggling groups.
 *
 * @param {{ label: string, group?: string, dimmed?: boolean, tooltip?: boolean }} props
 */
export function ScopeChip({ label, group, dimmed = false, tooltip = true }) {
  return (
    <li
      data-chip
      className={`group relative inline-flex items-center border border-etch bg-vault px-2.5 py-1.5 transition-[opacity,filter,border-color] duration-180 ease-snap hover:border-amber ${
        dimmed ? "opacity-25 grayscale" : "opacity-100 grayscale-0"
      }`}
    >
      <span aria-hidden="true" className="mono mono-sm mr-1.5 text-amber">
        +
      </span>
      <span className="mono mono-sm text-bone normal-case tracking-[0.04em]">
        {label}
      </span>

      {tooltip && group && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 left-1/2 z-20 -translate-x-1/2 -translate-y-full border border-etch bg-panel px-2 py-1 opacity-0 transition-opacity duration-180 group-hover:opacity-100"
        >
          <span className="mono mono-sm whitespace-nowrap text-amber">{group}</span>
        </span>
      )}
    </li>
  );
}
