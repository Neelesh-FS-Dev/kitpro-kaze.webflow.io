import { describe, expect, it } from 'vitest';
import registry from './interactions.json';
import { BREAKPOINTS } from './breakpoints';

const { interactions } = registry;

describe('interaction registry', () => {
  it('contains every interaction from the original site', () => {
    expect(interactions).toHaveLength(23);
  });

  it('only uses known trigger types', () => {
    const types = new Set(interactions.flatMap((item) => item.triggers.map((trigger) => trigger.type)));
    expect([...types].sort()).toEqual(['click', 'hover', 'load', 'scroll']);
  });

  it('only disables interactions on known breakpoints', () => {
    const known = Object.keys(BREAKPOINTS);
    for (const item of interactions) {
      for (const breakpoint of item.disabledOn) expect(known).toContain(breakpoint);
    }
  });

  it('uses GSAP ease names and known tween types for every action', () => {
    const tweens = new Set(['to', 'from', 'fromTo', 'set']);
    for (const item of interactions) {
      for (const action of item.actions) {
        expect(tweens.has(action.tween)).toBe(true);
        expect(action.ease).toMatch(/^(none|power\d\.(in|out|inOut)|back\.|bounce\.|circ\.|elastic\.|expo\.|sine\.)/);
      }
    }
  });
});
