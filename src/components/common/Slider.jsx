import { Children, useCallback, useId, useLayoutEffect, useRef, useState } from 'react';

const ARROW_IMAGE = {
  src: '/images/6a9e39ca82dc3fb45cf675d8_right-arrow.da723.png',
  alt: 'Black right-pointing arrow icon with a double outline and a white center.',
};

const SWIPE_LIMIT = 40;

function eachSlide(count, fn) {
  for (let slide = 0; slide < count; slide++) fn(slide);
}

/**
 * Horizontal image carousel with arrows, dots, keyboard and swipe support.
 * Motion matches the original site: each slide glides with a CSS transform, and infinite
 * mode brings the next slide in from one side while the previous one leaves on the other.
 */
export default function Slider({ children, duration = 500, easing = 'ease', infinite = true }) {
  const slides = Children.toArray(children);
  const count = slides.length;

  const maskId = useId();
  const maskRef = useRef(null);
  const slideRefs = useRef([]);
  const indexRef = useRef(0);
  const offsetRef = useRef(0);
  const widthRef = useRef(0);
  const shiftedRef = useRef(null);
  const pointerRef = useRef(null);
  const [index, setIndex] = useState(0);

  const place = useCallback((slide, x) => {
    const el = slideRefs.current[slide];
    if (!el) return;
    el.style.transition = 'none';
    el.style.transform = `translateX(${x}px)`;
    void el.offsetWidth;
  }, []);

  const glide = useCallback(
    (slide, x) => {
      const el = slideRefs.current[slide];
      if (!el) return;
      el.style.transition = `transform ${duration}ms ${easing}`;
      el.style.transform = `translateX(${x}px)`;
    },
    [duration, easing],
  );

  const move = useCallback(
    (target, { immediate = false } = {}) => {
      if (!count) return;
      const width = widthRef.current;
      const previous = indexRef.current;
      let next = target;
      let wrap = null;

      if (next < 0) {
        next = count - 1;
        if (infinite) wrap = { x: -count * width, from: 0, to: width };
      } else if (next >= count) {
        next = 0;
        if (infinite) wrap = { x: width, from: -(count - 1) * width, to: -count * width };
      }

      indexRef.current = next;
      setIndex(next);
      const offset = -next * width;
      const previousOffset = offsetRef.current;
      offsetRef.current = offset;

      if (immediate) {
        eachSlide(count, (slide) => place(slide, offset));
        return;
      }
      if (next === previous) return;

      if (wrap) {
        eachSlide(count, (slide) => {
          if (slide === previous) {
            place(slide, wrap.from);
            glide(slide, wrap.to);
          } else {
            place(slide, wrap.x);
            glide(slide, offset);
          }
        });
        shiftedRef.current = previous;
        return;
      }

      if (infinite && shiftedRef.current !== null) {
        place(shiftedRef.current, previousOffset);
        shiftedRef.current = null;
      }
      eachSlide(count, (slide) => glide(slide, offset));
    },
    [count, infinite, place, glide],
  );

  useLayoutEffect(() => {
    const mask = maskRef.current;
    if (!mask) return undefined;
    widthRef.current = mask.clientWidth;
    move(0, { immediate: true });

    const observer = new ResizeObserver(() => {
      widthRef.current = mask.clientWidth;
      move(indexRef.current, { immediate: true });
    });
    observer.observe(mask);
    return () => observer.disconnect();
  }, [move]);

  const previousSlide = () => move(indexRef.current - 1);
  const nextSlide = () => move(indexRef.current + 1);

  const onKey = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  const setSlideRef = useCallback(
    (slide) => (el) => {
      slideRefs.current[slide] = el;
    },
    [],
  );

  const onPointerDown = (event) => {
    pointerRef.current = { x: event.clientX };
  };

  const onPointerMove = (event) => {
    const state = pointerRef.current;
    if (!state) return;
    if (window.getSelection?.().toString()) return;
    const delta = event.clientX - state.x;
    state.x = event.clientX;
    const threshold = Math.min(Math.round(0.04 * window.innerWidth), SWIPE_LIMIT);
    if (Math.abs(delta) <= threshold) return;
    if (delta < 0) nextSlide();
    else previousSlide();
  };

  const endPointer = () => {
    pointerRef.current = null;
  };

  const activeIndex = index;

  return (
    <div
      className="slider w-slider"
      role="region"
      aria-label="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerLeave={endPointer}
      onPointerCancel={endPointer}
    >
      <div id={maskId} ref={maskRef} className="mask w-slider-mask" onDragStart={(event) => event.preventDefault()}>
        {slides.map((child, slide) => (
          <div
            key={slide}
            ref={setSlideRef(slide)}
            className="w-slide"
            role="group"
            aria-label={`${slide + 1} of ${count}`}
            aria-hidden={slide === activeIndex ? undefined : 'true'}
          >
            {child}
          </div>
        ))}
        <div className="w-slider-aria-label" aria-live="polite" aria-atomic="true">
          {`Slide ${activeIndex + 1} of ${count}.`}
        </div>
      </div>
      <div
        className="left-arrow w-slider-arrow-left"
        role="button"
        tabIndex={0}
        aria-controls={maskId}
        aria-label="previous slide"
        onClick={previousSlide}
        onKeyDown={(event) => onKey(event, previousSlide)}
      >
        <div className="icon-arrow left">
          <img src={ARROW_IMAGE.src} loading="lazy" alt={ARROW_IMAGE.alt} />
        </div>
      </div>
      <div
        className="right-arrow w-slider-arrow-right"
        role="button"
        tabIndex={0}
        aria-controls={maskId}
        aria-label="next slide"
        onClick={nextSlide}
        onKeyDown={(event) => onKey(event, nextSlide)}
      >
        <div className="icon-arrow right">
          <img src={ARROW_IMAGE.src} loading="lazy" alt={ARROW_IMAGE.alt} />
        </div>
      </div>
      <div className="slide-nav w-slider-nav w-slider-nav-invert w-round">
        {slides.map((_, slide) => {
          const active = slide === activeIndex;
          return (
            <div
              key={slide}
              className={active ? 'w-slider-dot w-active' : 'w-slider-dot'}
              role="button"
              tabIndex={active ? 0 : -1}
              aria-label={`Show slide ${slide + 1} of ${count}`}
              aria-pressed={active}
              style={{ marginLeft: '4px', marginRight: '4px' }}
              onClick={() => move(slide)}
              onKeyDown={(event) => onKey(event, () => move(slide))}
            />
          );
        })}
      </div>
    </div>
  );
}
