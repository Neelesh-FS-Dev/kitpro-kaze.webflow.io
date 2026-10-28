import { useEffect, useRef } from 'react';
import { mountInteractions } from '../../animations/engine';

/**
 * Wraps a page and starts its scroll, hover and click interactions once the page is in the DOM.
 */
export default function PageRoot({ children }) {
  const ref = useRef(null);

  useEffect(() => mountInteractions(ref.current), []);

  return <main ref={ref}>{children}</main>;
}
