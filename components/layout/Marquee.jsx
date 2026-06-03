/**
 * Marquee — the horizontal ticker used as section divider.
 * Pure CSS animation (server component).
 */
export default function Marquee({ items }) {
  // Duplicate the items so the loop is seamless with translateX(-50%).
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
