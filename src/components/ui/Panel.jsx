import { CornerBrackets } from "./CornerBrackets.jsx";

/**
 * Raised surface. Zero radius, hairline edge, corner ticks. Machined metal.
 *
 * @param {{ children: React.ReactNode, className?: string, as?: any,
 *   tone?: 'etch'|'amber'|'mint', flat?: boolean, brackets?: boolean }} props
 */
export function Panel({
  children,
  className = "",
  as: Tag = "div",
  tone = "etch",
  flat = false,
  brackets = true,
  ...rest
}) {
  return (
    <Tag
      className={`relative border border-etch ${flat ? "" : "bg-panel"} ${className}`}
      {...rest}
    >
      {brackets && <CornerBrackets tone={tone} />}
      {children}
    </Tag>
  );
}
