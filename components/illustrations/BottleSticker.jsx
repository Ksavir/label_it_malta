/** Bottle sticker with a curled-corner name label. */
export default function BottleSticker() {
  return (
    <svg viewBox="0 0 140 280" className="sticker-art" width="100%" height="100%">
      <rect x="48" y="6" width="44" height="40" rx="10" fill="currentColor" />
      <rect x="44" y="42" width="52" height="14" rx="6" fill="#6BAA75" />
      <rect x="52" y="54" width="36" height="22" fill="#A8D8E8" />
      <path d="M30 76 Q30 64 50 64 L90 64 Q110 64 110 76 L110 240 Q110 260 90 260 L50 260 Q30 260 30 240 Z" fill="#A8D8E8" stroke="currentColor" strokeWidth="3" />
      <path d="M30 76 Q30 64 50 64 L90 64 Q110 64 110 76 L110 100 L30 100 Z" fill="#8BC8DA" opacity=".6" />
      <g transform="translate(30 130)">
        <rect width="80" height="70" rx="10" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
        <path d="M70 0 L80 0 L80 10 Z" fill="#F5E89B" stroke="currentColor" strokeWidth="2" />
        <text x="40" y="34" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="18" fill="currentColor">Mia</text>
        <circle cx="40" cy="52" r="4" fill="#F4BB01" />
      </g>
      <path d="M40 80 Q38 160 42 240" stroke="#FAF5E8" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
    </svg>
  );
}
