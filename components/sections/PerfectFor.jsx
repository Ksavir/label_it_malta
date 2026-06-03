import { FITS } from '@/lib/content';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';

export default function PerfectFor() {
  return (
    <section className="fit section">
      <div className="container">
        <SectionHead
          kicker="№ 05 — Perfect for"
          title={
            <>
              <span>Every little thing</span>
              <em>they take to school.</em>
            </>
          }
        />

        <ul className="fit-grid" role="list">
          {FITS.map((f) => (
            <Reveal key={f.name} as="li" className={`fit fit--${f.bg}`}>
              <span className="fit-emoji" aria-hidden="true">{f.emoji}</span>
              <b>{f.name}</b>
              <small>{f.hint}</small>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
