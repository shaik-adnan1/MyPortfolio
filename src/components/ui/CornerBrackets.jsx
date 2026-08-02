/**
 * 8px L-shaped corner ticks instead of a full border. Instrument-panel detail —
 * the panel reads as machined and located, without being boxed in.
 *
 * @param {{ className?: string, tone?: 'etch' | 'amber' | 'mint' }} props
 */
export function CornerBrackets({ className = "", tone = "etch" }) {
  const color =
    tone === "amber"
      ? "border-amber"
      : tone === "mint"
        ? "border-mint"
        : "border-etch";

  return (
    <span aria-hidden="true" className={className}>
      <span className={`bracket bracket-tl ${color}`} />
      <span className={`bracket bracket-tr ${color}`} />
      <span className={`bracket bracket-bl ${color}`} />
      <span className={`bracket bracket-br ${color}`} />
    </span>
  );
}
