import { REVIEWS, COLOPHON } from '@/lib/content';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Avatar from '@/components/ui/Avatar';

const Stars = ({ count = 5 }) => (
  <div className="stars" aria-label={`${count} stars`}>★★★★★</div>
);

export default function Letters() {
  return (
    <section className="letters section" id="letters">
      <div className="container">
        <SectionHead
          kicker="№ 06 — Letters from parents"
          title={
            <>
              <span>From Sliema to</span>
              <em>Birżebbuġa,</em>
              <span>labels that travel.</span>
            </>
          }
        />

        <div className="letters-grid">
          {REVIEWS.map((r) => (
            <Reveal
              key={r.name}
              as="figure"
              className={`letter${r.lead ? ' letter--lead' : ''}`}
            >
              <Stars count={r.stars} />
              <blockquote><p>&ldquo;{r.quote}&rdquo;</p></blockquote>
              <figcaption>
                <Avatar initial={r.initial} color={r.initialBg} />
                <span>
                  <b>{r.name}</b>
                  <small>{r.place} · {r.role}</small>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <div className="colophon reveal" aria-label="As seen in">
          <span>As featured in</span>
          {COLOPHON.map((c) => <b key={c}>{c}</b>)}
        </div>
      </div>
    </section>
  );
}
