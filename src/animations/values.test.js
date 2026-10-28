import { describe, expect, it } from 'vitest';
import { toGsapProperty, viewportPixels } from './values';

describe('toGsapProperty', () => {
  it('turns percentage translations into xPercent / yPercent', () => {
    expect(toGsapProperty('x', '-100%')).toEqual({ key: 'xPercent', value: -100 });
    expect(toGsapProperty('y', '100%')).toEqual({ key: 'yPercent', value: 100 });
  });

  it('turns opacity percentages into 0-1 values', () => {
    expect(toGsapProperty('opacity', '50%')).toEqual({ key: 'opacity', value: 0.5 });
    expect(toGsapProperty('opacity', '100%').value).toBe(1);
  });

  it('keeps plain numbers and degrees as numbers', () => {
    expect(toGsapProperty('rotation', '20deg')).toEqual({ key: 'rotation', value: 20 });
    expect(toGsapProperty('scale', 1.3)).toEqual({ key: 'scale', value: 1.3 });
  });

  it('skips empty values', () => {
    expect(toGsapProperty('y', null)).toBeNull();
    expect(toGsapProperty('y', undefined)).toBeNull();
  });

  it('converts hsla border colours to rgba', () => {
    expect(toGsapProperty('borderColor', 'hsla(0, 0.00%, 0.00%, 0.00)').value).toBe('rgba(0, 0, 0, 0)');
  });
});

describe('viewportPixels', () => {
  it('converts viewport units against the current window size', () => {
    window.innerWidth = 1000;
    window.innerHeight = 500;
    expect(viewportPixels('-250vw')).toBe(-2500);
    expect(viewportPixels('-4.5vh')).toBeCloseTo(-22.5);
  });

  it('returns null for values that are not viewport units', () => {
    expect(viewportPixels('100%')).toBeNull();
  });
});
