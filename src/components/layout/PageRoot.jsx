import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { mountInteractions } from '../../animations/engine';

/**
 * Wraps a page and starts its scroll, hover and click interactions once the page is in the DOM.
 */
export default function PageRoot({ children }) {
  const ref = useRef(null);
  // React reuses this component when the route changes, so mount again for each path.
  const { pathname } = useLocation();

  useEffect(() => mountInteractions(ref.current), [pathname]);

  return <main ref={ref}>{children}</main>;
}
