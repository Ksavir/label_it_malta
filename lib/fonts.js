import { Fraunces, Caprasimo, Plus_Jakarta_Sans } from 'next/font/google';

/**
 * next/font self-hosts the Google Fonts and hoists the @font-face
 * declarations to module level. This:
 *  - eliminates render-blocking font requests (server-hoist-static-io)
 *  - provides a zero-CLS swap (rendering-hydration-no-flicker)
 *  - lets us set CSS variables that the global stylesheet references
 *
 * Note: when a font supports variable axes, the weight property must be
 * `'variable'` (or omitted) and the full weight range is available.
 */
export const fraunces = Fraunces({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

export const caprasimo = Caprasimo({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-caprasimo',
  display: 'swap',
});

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

/** Combined className for the <html> element. */
export const fontVariables = [fraunces.variable, caprasimo.variable, plusJakarta.variable].join(' ');
