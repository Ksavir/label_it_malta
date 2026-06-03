import { PACKS } from '@/lib/content';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import StickerPeel from '@/components/ui/StickerPeel';

/**
 * Shop — the four product packs grid.
 * Server component. All data comes from `lib/content.js`.
 */
const ILLU_BY_BG = {
  yellow: (
    <svg viewBox="0 0 200 180" width="100%" height="100%">
      <rect x="20" y="30" width="160" height="130" rx="22" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
      <rect x="40" y="20" width="40" height="22" rx="6" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="100" cy="95" r="34" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
      <text x="100" y="102" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="16" fill="currentColor">School</text>
      <rect x="50" y="138" width="100" height="10" rx="5" fill="#F5E89B" />
    </svg>
  ),
  sky: (
    <svg viewBox="0 0 200 180" width="100%" height="100%">
      <rect x="20" y="30" width="160" height="130" rx="22" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
      <rect x="40" y="20" width="40" height="22" rx="6" fill="#A8D8E8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="80" cy="95" r="22" fill="#A8D8E8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="120" cy="95" r="22" fill="#FFD4D4" stroke="currentColor" strokeWidth="2.5" />
      <text x="80" y="100" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="12" fill="currentColor">Tiny</text>
      <text x="120" y="100" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="12" fill="currentColor">Soft</text>
    </svg>
  ),
  lemon: (
    <svg viewBox="0 0 200 180" width="100%" height="100%">
      <rect x="20" y="30" width="160" height="130" rx="22" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
      <rect x="40" y="20" width="40" height="22" rx="6" fill="#F5E89B" stroke="currentColor" strokeWidth="2.5" />
      <path d="M70 60 L80 48 Q100 64 120 48 L130 60 L150 78 L138 90 L130 84 L130 138 L70 138 L70 84 L62 90 L50 78 Z" fill="#F5E89B" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  ),
  coral: (
    <svg viewBox="0 0 200 180" width="100%" height="100%">
      <rect x="20" y="30" width="160" height="130" rx="22" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
      <rect x="40" y="20" width="40" height="22" rx="6" fill="#FFD4D4" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="34" fill="#FFD4D4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M100 78 L106 94 L122 94 L110 104 L114 118 L100 110 L86 118 L90 104 L78 94 L94 94 Z" fill="#FF5841" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
};

export default function Shop() {
  return (
    <section className="shop section" id="shop">
      <div className="container">
        <SectionHead
          split
          kicker="№ 03 — The collection"
          title={
            <>
              <span>Packs for every</span>
              <em>stage of childhood.</em>
            </>
          }
          trailing={
            <Button as="a" href="#try" variant="ghost" size="sm">Build your own →</Button>
          }
        />

        <div className="pack-grid">
          {PACKS.map((p) => (
            <Reveal key={p.id} as="article" className={`pack pack--${p.bg}`}>
              <span className={`pack-flag${p.flagTone === 'pop' ? ' pack-flag--pop' : ''}`}>
                {p.badge}
              </span>
              <span className="pack-illu" aria-hidden="true">{ILLU_BY_BG[p.bg]}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul>
                {p.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              <div className="pack-foot">
                <span className="price">From <strong>€{p.price}</strong></span>
                <Button as="a" href="#try" variant={p.flagTone === 'pop' ? 'primary' : 'dark'} size="sm">
                  Customise
                </Button>
              </div>
              <StickerPeel />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
