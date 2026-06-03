'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ICONS, SWATCHES } from '@/lib/icons';

/**
 * Live preview state for the configurator's sticker.
 * Centralises name, colour, and icon state and provides a "bounce" trigger
 * used to restart the CSS keyframe animation on every change.
 *
 * Performance notes (vercel-react-best-practices):
 *  - `bounceKey` is a number we bump to retrigger the animation, instead of
 *    removing/re-adding a class (rerender-derived-state pattern).
 *  - `setName`, `setSwatch`, `setIcon` are wrapped in useCallback for stable
 *    identity (rerender-defer-reads).
 */
const initialSwatch = SWATCHES[0];
const initialIconKey = /** @type {keyof typeof ICONS} */ ('star');

export function useConfigurator() {
  const [name, setName] = useState('Luca');
  const [swatch, setSwatch] = useState(initialSwatch);
  const [iconKey, setIconKey] = useState(initialIconKey);
  const [bounceKey, setBounceKey] = useState(0);

  // bump bounce whenever any visible input changes
  useEffect(() => { setBounceKey((k) => k + 1); }, [name, swatch, iconKey]);

  const onNameInput  = useCallback((e) => setName(e.target.value || 'Luca'), []);
  const onSwatchPick = useCallback((s) => setSwatch(s), []);
  const onIconPick   = useCallback((k) => setIconKey(k), []);

  const previewRef = useRef(null);

  return {
    name, swatch, iconKey, bounceKey,
    iconSvg: ICONS[iconKey],
    previewRef,
    handlers: { onNameInput, onSwatchPick, onIconPick },
  };
}
