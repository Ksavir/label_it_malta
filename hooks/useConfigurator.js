'use client';

import { useCallback, useRef, useState } from 'react';
import { ICONS, SWATCHES } from '@/lib/icons';

const initialSwatch = SWATCHES[0];
const initialIconKey = /** @type {keyof typeof ICONS} */ ('star');

/**
 * Live preview state for the configurator's sticker.
 * Centralises name, colour, and icon state. On any change, the preview's
 * `bounce` class is briefly applied to retrigger the CSS `previewBounce`
 * keyframe (matches the original vanilla script).
 *
 * Performance notes (vercel-react-best-practices):
 *  - Stable handler identities via useCallback (rerender-defer-reads).
 *  - `isBouncing` is a boolean; the actual bounce class is set/cleared via
 *    a single boolean state, no extra renders (rerender-derived-state).
 *  - Reduced-motion users get a no-op so the animation never runs.
 */
export function useConfigurator() {
  const [name, setName] = useState('Luca');
  const [swatch, setSwatch] = useState(initialSwatch);
  const [iconKey, setIconKey] = useState(initialIconKey);
  const [isBouncing, setIsBouncing] = useState(false);

  const previewRef = useRef(null);
  const reduceMotion = useRef(false);
  if (typeof window !== 'undefined') {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const triggerBounce = useCallback(() => {
    if (reduceMotion.current) return;
    setIsBouncing(false);
    requestAnimationFrame(() => setIsBouncing(true));
  }, []);

  const onNameInput  = useCallback((e) => {
    setName(e.target.value || 'Luca');
    triggerBounce();
  }, [triggerBounce]);

  const onSwatchPick = useCallback((s) => {
    setSwatch(s);
    triggerBounce();
  }, [triggerBounce]);

  const onIconPick   = useCallback((k) => {
    setIconKey(k);
    triggerBounce();
  }, [triggerBounce]);

  const onBounceEnd = useCallback(() => setIsBouncing(false), []);

  return {
    name, swatch, iconKey, isBouncing,
    iconSvg: ICONS[iconKey],
    previewRef,
    handlers: { onNameInput, onSwatchPick, onIconPick, onBounceEnd },
  };
}
