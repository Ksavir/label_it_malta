/** Backpack sticker with a name label and dotted texture overlay. */
export default function BackpackSticker() {
  return (
    <svg viewBox="0 0 220 240" className="sticker-art" width="100%" height="100%">
      <defs>
        <pattern id="bp-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#1A1A1A" opacity=".18" />
        </pattern>
      </defs>
      <path d="M70 70 Q70 26 110 26 Q150 26 150 70" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
      <rect x="32" y="60" width="156" height="170" rx="34" fill="#FF5841" stroke="currentColor" strokeWidth="3" />
      <rect x="32" y="60" width="156" height="170" rx="34" fill="url(#bp-dots)" />
      <rect x="52" y="120" width="116" height="80" rx="20" fill="#E04531" stroke="currentColor" strokeWidth="3" />
      <line x1="110" y1="60" x2="110" y2="104" stroke="#FAF5E8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="110" cy="60" r="6" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
      <rect x="92" y="20" width="36" height="14" rx="7" fill="currentColor" />
      <g transform="translate(60 138) rotate(-3)">
        <rect width="100" height="48" rx="12" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
        <text x="50" y="30" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="20" fill="currentColor">Luca</text>
      </g>
    </svg>
  );
}
