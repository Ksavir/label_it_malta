'use client';

import { useStickyMasthead } from '@/hooks/useStickyMasthead';
import { useMobileNav } from '@/hooks/useMobileNav';
import { NAV_LINKS } from '@/lib/navigation';
import Button from '@/components/ui/Button';
import BrandMark from '@/components/illustrations/BrandMark';
import ArrowRight from '@/components/illustrations/ArrowRight';
import MobileNav from './MobileNav';

/**
 * Masthead — sticky header with brand, primary nav, and CTA.
 * The "is-scrolled" class is toggled by useStickyMasthead for any
 * additional styling hooks. The mobile menu state is local to the
 * component (consumed by both the burger button and MobileNav).
 */
export default function Masthead() {
  const ref = useStickyMasthead();
  const { isOpen, toggle, close } = useMobileNav();

  return (
    <header ref={ref} className="masthead" id="masthead">
      <div className="masthead-tape" aria-hidden="true">
        <div className="container masthead-tape__row">
          <span>✦ Issue 01 · Autumn &lsquo;26</span>
          <span>Made in Malta · Ships in 48h</span>
          <span>Free delivery on orders over €25</span>
          <span>✦ Issue 01 · Autumn &lsquo;26</span>
          <span>Made in Malta · Ships in 48h</span>
          <span>Free delivery on orders over €25</span>
        </div>
      </div>

      <div className="container masthead-nav">
        <a href="#top" className="brand" aria-label="Label it — home">
          <BrandMark size={40} />
          <span className="brand-name">Label <em>it</em></span>
        </a>

        <nav className="primary-nav" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="masthead-actions">
          <Button as="a" href="#try" variant="primary" size="sm">
            Make a label
            <ArrowRight size={16} />
          </Button>
          <button
            type="button"
            className="burger"
            id="burger"
            aria-expanded={isOpen}
            aria-controls="mobileNav"
            aria-label="Toggle menu"
            onClick={toggle}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <MobileNav isOpen={isOpen} onLinkClick={close} />
    </header>
  );
}
