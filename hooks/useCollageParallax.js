'use client';

import { useEffect, useRef } from 'react';

/**
 * Mouse-parallax on a wrapper. On touch devices or when reduced motion
 * is preferred, this hook is a no-op.
 *
 * Strategy:
 *  - On mousemove, pause CSS animations (animationPlayState) on the
 *    targeted children and apply a per-child translate3d.
 *  - On mouseleave, restore the animation and clear the transform.
 *  This gives crisp parallax without fighting keyframe transforms
 *  (rendering-animate-svg-wrapper principle: animate the wrapper, not
 *  the animated child).
 */
export function useCollageParallax(selector = '.sticker, .float-name') {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hover  = window.matchMedia('(hover: hover)').matches;
    if (reduce || !hover) return;

    const children = root.querySelectorAll(selector);
    if (!children.length) return;

    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      children.forEach((el, i) => {
        const depth = (i % 3) + 1;
        el.style.animationPlayState = 'paused';
        el.style.transform = `translate3d(${(cx * 14 * depth).toFixed(1)}px, ${(cy * 14 * depth).toFixed(1)}px, 0)`;
      });
    };
    const onLeave = () => {
      children.forEach((el) => {
        el.style.animationPlayState = '';
        el.style.transform = '';
      });
    };

    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseleave', onLeave);
    return () => {
      root.removeEventListener('mousemove', onMove);
      root.removeEventListener('mouseleave', onLeave);
    };
  }, [selector]);

  return ref;
}
