'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Toggle `.is-scrolled` on an element after `threshold` pixels.
 * Uses a passive scroll listener (client-passive-event-listeners).
 */
export function useStickyMasthead(threshold = 12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      el.classList.toggle('is-scrolled', window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return ref;
}
