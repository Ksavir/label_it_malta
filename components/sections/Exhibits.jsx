import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';

/**
 * Exhibits — the "Why us" four-card grid. Server component.
 * Icons are inline SVGs (no external file loads; the only client cost
 * is the reveal animation, which is a CSS transition).
 */
const EXHIBITS = [
  {
    n: '01',
    title: 'Waterproof',
    body: 'Stuck on a dripping bottle, a soup spoon or a puddle. Still there in the morning.',
    bg: 'exhibit--yellow',
    art: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 30 Q16 12 32 12 Q48 12 48 30 Q48 46 32 46 Q16 46 16 30Z" />
        <path d="M24 30 Q24 22 32 22 Q40 22 40 30 Q40 38 32 38" />
        <path d="M40 46 L40 56 Q40 60 44 60 L62 60 Q66 60 66 56 L66 36" />
        <path d="M16 70 L66 70" strokeDasharray="2 4" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Iron-on',
    body: 'Soft, flexible name tags that fuse onto uniforms in 12 seconds. No scratchy edges.',
    bg: 'exhibit--sky',
    art: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 22 L40 12 L64 22 L52 50 L28 50 Z" fill="#F4BB01" />
        <path d="M30 28 Q40 18 50 28 L48 50 L32 50 Z" fill="#fff" />
        <path d="M40 50 L40 64" />
        <path d="M22 64 L58 64" strokeDasharray="3 4" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Cute designs',
    body: 'Dinosaurs, rainbows, footballs and cats. A motif your child can spot from across the classroom.',
    bg: 'exhibit--blush',
    art: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <path d="M40 10 L46 30 L66 30 L50 42 L56 62 L40 50 L24 62 L30 42 L14 30 L34 30 Z" fill="#F4BB01" />
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Made for Malta',
    body: 'From Sliema to Gozo. Designed around local nurseries, schools and summer camps.',
    bg: 'exhibit--sage',
    art: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 64 L40 14 L66 64 Z" fill="#6BAA75" />
        <rect x="32" y="46" width="16" height="18" fill="#FAF5E8" />
        <path d="M40 14 L40 46" />
        <path d="M22 32 L40 18 L58 32" />
      </svg>
    ),
  },
];

export default function Exhibits() {
  return (
    <section className="exhibits section" id="why">
      <div className="container">
        <SectionHead
          kicker="№ 01 — Why us"
          title={
            <>
              <span>Labels that</span>
              <em>survive</em>
              <span>the chaos of childhood.</span>
            </>
          }
          dek="We don't believe in pretty labels that peel off in week two. We make the kind that come back from the school lost-property box — because they're still on the bottle."
          split
        />

        <ol className="exhibit-grid" role="list">
          {EXHIBITS.map((e) => (
            <Reveal key={e.n} as="li" className={`exhibit ${e.bg}`}>
              <span className="exhibit-num">{e.n}</span>
              <span className="exhibit-art" aria-hidden="true">{e.art}</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
