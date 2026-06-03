'use client';

import { FAQS } from '@/lib/content';
import { useAccordion } from '@/hooks/useAccordion';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';

/**
 * FAQ — accordion using useAccordion. Each item renders with the proper
 * ARIA wiring (aria-expanded, max-height transition). We control the
 * open state from a single source to make analytics / URL hash sync
 * trivial to add later.
 */
export default function FAQ() {
  const { isOpen, onItemClick } = useAccordion();

  return (
    <section className="faq section" id="faq">
      <div className="container faq-grid">
        <SectionHead
          kicker="№ 07 — Q&A"
          title={
            <>
              <span>The little</span>
              <em>questions,</em>
              <span>answered.</span>
            </>
          }
        />

        <ul className="faq-list" role="list">
          {FAQS.map((f, i) => {
            const open = isOpen(i);
            const num = `Q${String(i + 1).padStart(2, '0')}`;
            return (
              <Reveal key={f.q} as="li" className={`faq${open ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={open}
                  onClick={() => onItemClick(i)}
                >
                  <span className="faq-q__num">{num}</span>
                  <span className="faq-q__text">{f.q}</span>
                  <span className="faq-q__icon" aria-hidden="true" />
                </button>
                <div className="faq-a" role="region">
                  <p>{f.a}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
