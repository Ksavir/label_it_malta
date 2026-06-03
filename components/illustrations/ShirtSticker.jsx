/** T-shirt sticker with an iron-on style name label. */
export default function ShirtSticker() {
  return (
    <svg viewBox="0 0 220 220" className="sticker-art" width="100%" height="100%">
      <path d="M40 50 L80 24 Q110 50 140 24 L180 50 L210 78 L184 102 L172 90 L172 196 Q172 210 158 210 L62 210 Q48 210 48 196 L48 90 L36 102 L10 78 Z" fill="#F4BB01" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M80 24 Q110 50 140 24 Q140 44 110 50 Q80 44 80 24 Z" fill="#E0A500" stroke="currentColor" strokeWidth="3" />
      <g transform="translate(70 110)">
        <rect width="80" height="40" rx="20" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 3" />
        <text x="40" y="26" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="16" fill="currentColor">Emma</text>
      </g>
    </svg>
  );
}
