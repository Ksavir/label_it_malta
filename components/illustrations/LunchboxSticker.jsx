/** Lunchbox sticker with an apple-stamp name sticker. */
export default function LunchboxSticker() {
  return (
    <svg viewBox="0 0 220 200" className="sticker-art" width="100%" height="100%">
      <path d="M70 38 Q110 8 150 38" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
      <rect x="14" y="40" width="192" height="146" rx="28" fill="#6BAA75" stroke="currentColor" strokeWidth="3" />
      <rect x="14" y="40" width="192" height="40" rx="28" fill="#558F5E" stroke="currentColor" strokeWidth="3" />
      <line x1="110" y1="44" x2="110" y2="80" stroke="currentColor" strokeWidth="2" strokeDasharray="3 4" />
      <rect x="36" y="60" width="24" height="14" rx="4" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
      <rect x="160" y="60" width="24" height="14" rx="4" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
      <g transform="translate(72 110)">
        <circle r="26" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
        <path d="M-8 -4 Q-8 -14 0 -14 Q8 -14 8 -4" fill="#FF5841" stroke="currentColor" strokeWidth="2.5" />
        <path d="M2 -14 Q6 -20 12 -20" fill="none" stroke="#6BAA75" strokeWidth="3" strokeLinecap="round" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="11" fill="currentColor">Luca</text>
      </g>
    </svg>
  );
}
