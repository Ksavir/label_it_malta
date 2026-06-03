/** Brand mark — yellow rounded square with the L·i monogram and a tiny coral dot. */
export default function BrandMark({ size = 40 }) {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <rect x="2" y="2" width="44" height="44" rx="14" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
        <text x="24" y="32" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="26" fill="currentColor">L·i</text>
        <circle cx="38" cy="10" r="3" fill="#FF5841" />
      </svg>
    </span>
  );
}
