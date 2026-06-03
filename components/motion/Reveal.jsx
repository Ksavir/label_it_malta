'use client';

import { useReveal } from '@/hooks/useReveal';

/**
 * Reveal — drop-in wrapper that adds the `.reveal` class and uses
 * `useReveal` to add `.is-in` on scroll.
 *
 * Use the `as` prop to render a different element when needed.
 * Use the `delay` prop (in seconds) to stagger reveal across a list.
 */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useReveal();
  const cls = ['reveal', className].filter(Boolean).join(' ');
  const style = delay ? { '--d': `${delay}s` } : undefined;
  return (
    <Tag ref={ref} className={cls} style={style} {...rest}>
      {children}
    </Tag>
  );
}
