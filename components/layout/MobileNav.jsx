'use client';

import { NAV_LINKS } from '@/lib/navigation';
import Button from '@/components/ui/Button';

/**
 * MobileNav — the slide-down panel under the masthead.
 * Open state is owned by useMobileNav (a single source of truth shared
 * with the burger button).
 */
export default function MobileNav({ isOpen, onLinkClick }) {
  return (
    <nav
      id="mobileNav"
      className={`mobile-nav${isOpen ? ' is-open' : ''}`}
      hidden={!isOpen}
    >
      {NAV_LINKS.map((l) => (
        <a key={l.href} href={l.href} onClick={onLinkClick}>{l.label}</a>
      ))}
      <Button as="a" href="#try" variant="primary" size="md" block onClick={onLinkClick}>
        Make a label
      </Button>
    </nav>
  );
}
