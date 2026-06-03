/**
 * Icon library for the configurator.
 * Each entry returns a JSX-friendly SVG string (we render via dangerouslySetInnerHTML
 * only in the configurator preview, so strings are fine here).
 *
 * Keys are also used in the `data-icon` attribute on configurator buttons.
 */
export const ICON_KEYS = /** @type {const} */ ([
  'star',
  'heart',
  'dino',
  'rainbow',
  'football',
  'cat',
]);

/** @type {Record<typeof ICON_KEYS[number], string>} */
export const ICONS = {
  star:     '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M16 2 L20 13 L31 13 L22 20 L25 31 L16 24 L7 31 L10 20 L1 13 L12 13 Z"/></svg>',
  heart:    '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M16 28 C 6 22 2 16 2 10 C 2 5 6 2 10 2 C 13 2 15 4 16 6 C 17 4 19 2 22 2 C 26 2 30 5 30 10 C 30 16 26 22 16 28 Z"/></svg>',
  dino:     '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M6 22 Q4 14 10 12 L14 8 L16 10 L20 10 L22 12 L26 12 L28 16 L26 20 L22 22 L20 26 L12 26 L10 24 Z"/><circle cx="22" cy="16" r="1.8" fill="#FAF5E8"/></svg>',
  rainbow:  '<svg viewBox="0 0 32 32" width="44" height="44" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M4 26 A 12 12 0 0 1 28 26"/><path d="M8 26 A 8 8 0 0 1 24 26" stroke="#FF5841"/><path d="M12 26 A 4 4 0 0 1 20 26" stroke="#F4BB01"/></svg>',
  football: '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><circle cx="16" cy="16" r="12"/><path d="M16 6 L20 12 L26 14 L22 20 L24 26 L16 22 L8 26 L10 20 L6 14 L12 12 Z" fill="#FAF5E8"/></svg>',
  cat:      '<svg viewBox="0 0 32 32" width="44" height="44" fill="currentColor"><path d="M6 14 L8 6 L14 12 L18 12 L24 6 L26 14 L28 18 L26 22 L24 26 L8 26 L6 22 L4 18 Z"/><circle cx="12" cy="18" r="1.8" fill="#FAF5E8"/><circle cx="20" cy="18" r="1.8" fill="#FAF5E8"/></svg>',
};

/**
 * Color swatches for the configurator.
 * Each swatch maps a base color to an inner ring color and a text color.
 */
export const SWATCHES = /** @type {const} */ ([
  { key: 'sunshine', label: 'Sunshine', c: '#F4BB01', c2: '#FAF5E8', tx: '#1A1A1A' },
  { key: 'coral',    label: 'Coral',    c: '#FF5841', c2: '#FAF5E8', tx: '#1A1A1A' },
  { key: 'ink',      label: 'Ink',      c: '#1A1A1A', c2: '#F5E89B', tx: '#F4BB01' },
  { key: 'sage',     label: 'Sage',     c: '#6BAA75', c2: '#FAF5E8', tx: '#FAF5E8' },
  { key: 'sky',      label: 'Sky',      c: '#A8D8E8', c2: '#FAF5E8', tx: '#1A1A1A' },
  { key: 'blush',    label: 'Blush',    c: '#FFD4D4', c2: '#FAF5E8', tx: '#FF5841' },
]);
