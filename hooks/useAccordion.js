'use client';

import { useCallback, useState } from 'react';

/**
 * Single-open accordion. Returns the open index and a click handler.
 * Use with a list of items that have a `.is-open` toggle target.
 *
 * Pass `setter` to mirror state to an external controller (e.g. analytics).
 */
export function useAccordion(initial = -1) {
  const [openIndex, setOpenIndex] = useState(initial);

  const onItemClick = useCallback((index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }, []);

  return { openIndex, onItemClick, isOpen: (i) => openIndex === i };
}
