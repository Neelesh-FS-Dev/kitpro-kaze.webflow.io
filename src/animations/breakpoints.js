/**
 * Breakpoints used by the interaction data. An interaction can be disabled on some of them
 * (see `disabledOn` in interactions.json), so the engine re-initialises when one changes.
 */
export const BREAKPOINTS = {
  tiny: '(max-width: 479px)',
  small: '(min-width: 480px) and (max-width: 767px)',
  medium: '(min-width: 768px) and (max-width: 991px)',
  main: '(min-width: 992px)',
};

export function currentBreakpoint() {
  const match = Object.keys(BREAKPOINTS).find((name) => window.matchMedia(BREAKPOINTS[name]).matches);
  return match ?? 'main';
}
