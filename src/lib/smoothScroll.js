import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;

/**
 * Starts Lenis once and drives it from the GSAP ticker so ScrollTrigger stays in sync.
 */
export function startSmoothScroll() {
  if (lenis) return lenis;

  lenis = new Lenis({
    smooth: true,
    lerp: 0.1,
    wheelMultiplier: 0.75,
    infinite: false,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1);

// Same duration curve as the original site, so long jumps take a little longer than short ones.
function anchorDuration(distance) {
  return (472.143 * Math.log(Math.abs(distance) + 125) - 2000) / 1000;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scrolls to an element with the same easing as the original anchor links.
 */
export function scrollToElement(element) {
  if (!element) return;
  const instance = startSmoothScroll();
  const distance = element.getBoundingClientRect().top;

  if (reducedMotion()) {
    instance.scrollTo(element, { immediate: true });
  } else {
    instance.scrollTo(element, { duration: Math.max(anchorDuration(distance), 0.1), easing: easeInOutCubic });
  }

  element.setAttribute('tabindex', '-1');
  element.focus({ preventScroll: true });
}

/**
 * Handles in-page links (href="#id") on the whole document.
 */
export function handleAnchorClick(event) {
  const link = event.target.closest?.('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  scrollToElement(target);
}

/**
 * Moves to the top of the page on navigation between routes.
 */
export function resetScroll() {
  lenis?.scrollTo(0, { immediate: true });
}
