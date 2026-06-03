'use client';

import { useEffect, useRef } from 'react';

/**
 * Draw an SVG path (via `.is-drawn` on a target element) when it enters
 * the viewport. We use the same IntersectionObserver pattern as useReveal
 * for consistency.
 */
export function usePathDraw(threshold = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.classList.add('is-drawn');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}
