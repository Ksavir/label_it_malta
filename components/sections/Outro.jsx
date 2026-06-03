import Reveal from '@/components/motion/Reveal';
import Button from '@/components/ui/Button';
import ArrowRight from '@/components/illustrations/ArrowRight';

export default function Outro() {
  return (
    <section className="outro section">
      <div className="container">
        <Reveal className="outro-card">
          <span className="outro-shapes" aria-hidden="true">
            <span className="os os1" />
            <span className="os os2" />
            <span className="os os3" />
            <span className="os os4" />
          </span>
          <p className="section-num">№ 08 — Subscribe &amp; save</p>
          <h2 className="title">
            <span>Ready to label everything</span>
            <em>before school starts?</em>
          </h2>
          <p className="outro-dek">Designed in Sliema, printed in Malta, on every backpack in the country by Monday.</p>
          <div className="outro-actions">
            <Button as="a" href="#try" variant="dark" size="lg">
              Make your labels
              <ArrowRight size={22} />
            </Button>
            <Button as="a" href="#shop" variant="ghost" size="lg">See the packs</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
