/**
 * Renders Paddle's already-formatted total verbatim. The decimal part is only
 * wrapped in a smaller span for typography; no characters, rounding, or locale
 * formatting are changed.
 */
export default function PaddlePrice({ value, className }) {
  if (!value) return null;

  const match = value.match(/^(.*)([.,])(\d{1,2})$/);
  if (!match) return <span className={className}>{value}</span>;

  return (
    <span className={className}>
      {match[1]}
      <span className="text-[0.62em]">
        {match[2]}
        {match[3]}
      </span>
    </span>
  );
}
