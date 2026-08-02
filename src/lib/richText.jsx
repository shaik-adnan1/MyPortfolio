/**
 * The resume bullets carry `**emphasis**` markers so the data files stay
 * plain strings rather than JSX. This is the whole "parser" — deliberately
 * minimal, because the only markup the content needs is one level of emphasis.
 *
 * @param {string} text
 * @returns {(string | JSX.Element)[]}
 */
export function richText(text) {
  return text.split("**").map((chunk, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-medium text-amber">
        {chunk}
      </strong>
    ) : (
      chunk
    ),
  );
}
