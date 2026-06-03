'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Demo "add to cart" button state. Returns the visual state and a click
 * handler that flips it for 2.4s.
 */
export function useAddToCart(label = 'Add to cart', cartIcon = null) {
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = useCallback((e) => {
    e.preventDefault();
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2400);
  }, []);

  return { added, onClick, label };
}
