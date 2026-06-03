'use client';

import { usePathDraw } from '@/hooks/usePathDraw';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';

const STEPS = [
  {
    n: '01',
    title: 'Choose your pack',
    body: 'Mix stickers, iron-ons and shoe labels. Build a pack that fits the year ahead.',
    illu: (
      <svg viewBox="0 0 80 80" width="64" height="64">
        <rect x="10" y="14" width="60" height="56" rx="10" fill="#FAF5E8" stroke="currentColor" strokeWidth="2.5" />
        <rect x="18" y="24" width="44" height="8" rx="4" fill="#F5E89B" />
        <rect x="18" y="38" width="32" height="6" rx="3" fill="#A8D8E8" />
        <rect x="18" y="50" width="38" height="6" rx="3" fill="#FFD4D4" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Personalise it',
    body: 'Pick the name, font, colour and a tiny icon. Watch your label come to life in real time.',
    illu: (
      <svg viewBox="0 0 80 80" width="64" height="64">
        <circle cx="40" cy="40" r="26" fill="#F4BB01" stroke="currentColor" strokeWidth="2.5" />
        <text x="40" y="46" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="14" fill="currentColor">Luca</text>
        <circle cx="62" cy="22" r="10" fill="#FF5841" stroke="currentColor" strokeWidth="2.5" />
        <path d="M58 22 L61 25 L66 19" fill="none" stroke="#FAF5E8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Stick, iron, label',
    body: 'Peel, press and pack. Every label arrives pre-cut and ready for the first day.',
    illu: (
      <svg viewBox="0 0 80 80" width="64" height="64">
        <path d="M16 28 L40 12 L64 28 L64 64 Q64 70 58 70 L22 70 Q16 70 16 64 Z" fill="#6BAA75" stroke="currentColor" strokeWidth="2.5" />
        <rect x="28" y="40" width="24" height="18" rx="4" fill="#FAF5E8" stroke="currentColor" strokeWidth="2" />
        <text x="40" y="53" textAnchor="middle" fontFamily="Caprasimo, serif" fontSize="10" fill="currentColor">Hi</text>
      </svg>
    ),
  },
];

/**
 * HowPath — the 3-step timeline connected by a "Bright Path" SVG.
 * The dashed path uses two stacked SVG paths: a black guide (always
 * visible) and a yellow fill that draws on scroll.
 */
export default function HowPath() {
  const fillRef = usePathDraw(0.3);

  return (
    <section className="how section" id="how">
      <div className="container">
        <SectionHead
          kicker="№ 02 — How it works"
          title={
            <>
              <span>Three small steps.</span>
              <em>One very calm morning.</em>
            </>
          }
        />

        <div className="path">
          <svg className="path-line" viewBox="0 0 1100 200" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M30 160 C 220 30, 440 200, 620 90 S 980 30, 1070 130"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="2 12"
            />
            <path
              ref={fillRef}
              d="M30 160 C 220 30, 440 200, 620 90 S 980 30, 1070 130"
              fill="none"
              stroke="#F4BB01"
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="100"
              className="path-fill"
            />
          </svg>

          <ol className="path-steps" role="list">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} as="li" className="path-step" delay={i * 0.15}>
                <span className="path-num">{s.n}</span>
                <article className="path-card">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="path-illu" aria-hidden="true">{s.illu}</span>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
