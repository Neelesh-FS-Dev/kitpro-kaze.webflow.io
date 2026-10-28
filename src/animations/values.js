/**
 * Converts the animation values stored in interactions.json into values GSAP understands.
 * Viewport units and CSS variables are resolved lazily so they stay correct after a resize.
 */

const VIEWPORT_UNIT = /^(-?[\d.]+)(vw|vh)$/;
const CSS_VAR = /var\((--[^)]+)\)/;

export function viewportPixels(value) {
  const match = VIEWPORT_UNIT.exec(value);
  if (!match) return null;
  const amount = parseFloat(match[1]);
  const basis = match[2] === 'vw' ? window.innerWidth : window.innerHeight;
  return (amount * basis) / 100;
}

export function resolveCssVariable(element, value) {
  const match = CSS_VAR.exec(value);
  if (!match || !element) return value;
  const resolved = getComputedStyle(element).getPropertyValue(match[1]).trim();
  return resolved ? value.replace(match[0], resolved) : value;
}

function hslaToRgba(value) {
  const match = /^hsla\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*,\s*([\d.]+)\s*\)$/.exec(value);
  if (!match) return value;
  const h = parseFloat(match[1]) / 360;
  const s = parseFloat(match[2]) / 100;
  const l = parseFloat(match[3]) / 100;
  const a = parseFloat(match[4]);
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t) => {
    let x = t;
    if (x < 0) x += 1;
    if (x > 1) x -= 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  const r = Math.round(channel(h + 1 / 3) * 255);
  const g = Math.round(channel(h) * 255);
  const b = Math.round(channel(h - 1 / 3) * 255);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Maps one interaction property to GSAP vars. Returns null when the value cannot be used.
 * Element-dependent values come back as functions so GSAP evaluates them per target.
 */
export function toGsapProperty(prop, value) {
  if (value === null || value === undefined) return null;

  if (prop === 'x' || prop === 'y') {
    if (typeof value === 'string' && value.endsWith('%')) {
      return { key: prop === 'x' ? 'xPercent' : 'yPercent', value: parseFloat(value) };
    }
    if (typeof value === 'string' && VIEWPORT_UNIT.test(value)) {
      return { key: prop, value: () => viewportPixels(value) };
    }
    return { key: prop, value: parseFloat(value) };
  }

  if (prop === 'opacity') {
    const number = parseFloat(value);
    return { key: prop, value: typeof value === 'string' && value.endsWith('%') ? number / 100 : number };
  }

  if (prop === 'width' || prop === 'height') {
    if (typeof value === 'string' && CSS_VAR.test(value)) {
      return { key: prop, value: (index, element) => resolveCssVariable(element, value) };
    }
    if (typeof value === 'string' && VIEWPORT_UNIT.test(value)) {
      return { key: prop, value: () => `${viewportPixels(value)}px` };
    }
    return { key: prop, value };
  }

  if (prop === 'borderColor') {
    return { key: prop, value: hslaToRgba(value) };
  }

  if (
    prop === 'rotation' ||
    prop === 'skewX' ||
    prop === 'skewY' ||
    prop === 'scale' ||
    prop === 'scaleX' ||
    prop === 'scaleY'
  ) {
    return { key: prop, value: parseFloat(value) };
  }

  return { key: prop, value };
}
