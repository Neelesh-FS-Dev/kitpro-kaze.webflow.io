import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import registry from './interactions.json';
import { BREAKPOINTS, currentBreakpoint } from './breakpoints';
import { getScene } from './sceneRegistry';
import { toGsapProperty } from './values';

/**
 * Plays the scroll, hover, click and load interactions described in interactions.json.
 * Each interaction becomes a paused GSAP timeline; triggers play, reverse or scrub it.
 */

const SPLINE_PROPERTY = /^(position|rotation|scale)(X|Y|Z)$/;
const interactions = registry.interactions;

gsap.registerPlugin(SplitText);

// The element itself counts when it matches the selector, as it did in the original interactions.
function queryAll(scope, selector) {
  const found = Array.from(scope.querySelectorAll(selector));
  if (scope.matches(selector)) found.unshift(scope);
  return found;
}

function resolveTargets(target, { root, scopeEl, triggerEl }) {
  if (target.instance) return Array.from(root.querySelectorAll(`[data-anim-id="${target.instance}"]`));
  if (target.within) return triggerEl ? Array.from(triggerEl.querySelectorAll(target.selector)) : [];
  return queryAll(scopeEl, target.selector);
}

/**
 * Splits an element's text into words or letters (wrapped in masks when requested), once per build.
 * Elements without text fall back to the element itself, as the original runtime does.
 */
function splitPieces(element, { type, mask }, context) {
  const kind = type === 'chars' ? 'chars' : 'words';
  let entry = context.splits.get(element);
  if (!entry || !entry.types.includes(kind)) {
    if (entry) entry.split.revert();
    const types = [...new Set([...(entry?.types ?? []), kind])];
    if (types.includes('chars') && !types.includes('words')) types.push('words');
    const split = new SplitText(element, { type: types.join(', '), mask, tag: 'span' });
    for (const [pieces, display] of [
      [split.lines, 'block'],
      [split.words, 'inline-block'],
      [split.chars, 'inline-block'],
    ]) {
      pieces.forEach((piece) => Object.assign(piece.style, { position: 'relative', display }));
    }
    if (mask) {
      split.masks.forEach((piece) =>
        Object.assign(piece.style, { display: mask === 'lines' ? 'block' : 'inline-block' }),
      );
    }
    entry = { split, types };
    context.splits.set(element, entry);
    context.track(() => split.revert());
  }
  const pieces = entry.split[kind] ?? [];
  return pieces.length ? pieces : [element];
}

function addDomAction(timeline, action, context) {
  const resolved = action.targets.flatMap((target) => resolveTargets(target, context));
  const elements = action.splitText
    ? resolved.flatMap((element) => splitPieces(element, action.splitText, context))
    : resolved;
  if (!elements.length) return;

  if (action.tween === 'set') {
    const vars = {};
    for (const [prop, [, end]] of Object.entries(action.props)) {
      const mapped = toGsapProperty(prop, end);
      if (mapped) vars[mapped.key] = mapped.value;
    }
    timeline.set(elements, { ...vars, immediateRender: false }, action.position);
    return;
  }

  const timing = {
    duration: action.duration,
    ease: action.ease,
    ...(action.stagger ? { stagger: { amount: action.stagger } } : {}),
  };
  // 'from' animates from the start value to where the element currently rests, as the original did;
  // 'fromTo' uses both values; 'to' only needs the end value.
  const fromBased = action.tween === 'from' || action.tween === 'fromTo';
  const start = {};
  const end = {};
  const from = {};
  const to = {};

  for (const [prop, [startValue, endValue]] of Object.entries(action.props)) {
    const s = toGsapProperty(prop, startValue);
    const e = toGsapProperty(prop, endValue);
    if (action.tween === 'fromTo' && s && e) {
      start[s.key] = s.value;
      end[e.key] = e.value;
    } else if (fromBased && s) {
      from[s.key] = s.value;
    } else if (e) {
      to[e.key] = e.value;
    }
  }

  if (Object.keys(to).length) timeline.to(elements, { ...to, ...timing }, action.position);

  // Start states apply straight away, as the original did on page load. A 'from' property returns to the
  // value the element rests at, which is read before the start state is applied.
  for (const [key, startValue] of Object.entries(from)) {
    const rest = elements.map((element) => gsap.getProperty(element, key));
    gsap.set(elements, { [key]: startValue });
    timeline.fromTo(elements, { [key]: startValue }, { [key]: (index) => rest[index], ...timing }, action.position);
  }

  if (Object.keys(end).length) {
    gsap.set(elements, start);
    timeline.fromTo(elements, start, { ...end, ...timing }, action.position);
  }
}

function addSplineAction(timeline, action, context) {
  const instance = action.targets.find((target) => target.instance)?.instance;
  const scene = context.scenes.get(instance);
  const object = scene?.findObjectById?.(action.spline.objectId);
  if (!object) return;

  for (const [key, range] of Object.entries(action.spline.props)) {
    const match = SPLINE_PROPERTY.exec(key);
    if (!match) continue;
    const vector = object[match[1]];
    if (!vector) continue;
    const axis = match[2].toLowerCase();
    timeline.fromTo(
      vector,
      { [axis]: range.from ?? vector[axis] },
      { [axis]: range.to ?? vector[axis], duration: action.duration, ease: action.ease },
      action.position,
    );
  }
}

function buildTimeline(interaction, context) {
  const timeline = gsap.timeline({ paused: true });
  for (const action of interaction.actions) {
    if (action.spline) addSplineAction(timeline, action, context);
    else addDomAction(timeline, action, context);
  }
  return timeline;
}

// Resting sizes are measured when the interactions are built, so wait until fonts and images have settled.
async function pageSettled() {
  await document.fonts?.ready;
  if (document.readyState !== 'complete') {
    await new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  }
}

// A scene that takes too long is left out, so slow 3D loads never hold up the rest of the page.
const SCENE_TIMEOUT = 8000;

async function loadScenes(interaction) {
  const ids = new Set(
    interaction.actions
      .filter((action) => action.spline)
      .flatMap((action) => action.targets.filter((target) => target.instance).map((target) => target.instance)),
  );
  const scenes = new Map();
  await Promise.all(
    [...ids].map(async (id) => {
      const pending = getScene(id);
      if (!pending) return;
      try {
        const timeout = new Promise((resolve) => setTimeout(() => resolve(null), SCENE_TIMEOUT));
        const scene = await Promise.race([pending, timeout]);
        if (scene) scenes.set(id, scene);
      } catch {
        // A scene that fails to load leaves its tweens out; the rest of the page still animates.
      }
    }),
  );
  return scenes;
}

const hasScroll = (interaction) => interaction.triggers.some((trigger) => trigger.type === 'scroll');

function control(name, timeline) {
  if (name === 'play') timeline.play();
  else if (name === 'reverse' || name === 'reverseFlipEase') timeline.reverse();
}

function bindTrigger(trigger, elements, timeline, state, track) {
  if (trigger.type === 'click') {
    for (const element of elements) {
      const onClick = () => {
        state.open = !state.open;
        if (state.open) timeline.play();
        else timeline.reverse();
      };
      track(() => element.removeEventListener('click', onClick));
      element.addEventListener('click', onClick);
    }
  }

  if (trigger.type === 'hover') {
    for (const element of elements) {
      const onEnter = () => control(trigger.enter, timeline);
      const onLeave = () => control(trigger.leave, timeline);
      element.addEventListener('mouseenter', onEnter);
      element.addEventListener('mouseleave', onLeave);
      track(() => {
        element.removeEventListener('mouseenter', onEnter);
        element.removeEventListener('mouseleave', onLeave);
      });
    }
  }

  if (trigger.type === 'scroll') {
    for (const element of elements) {
      ScrollTrigger.create({
        trigger: element,
        start: trigger.scroll.start,
        end: trigger.scroll.end,
        scrub: trigger.scroll.scrub,
        animation: timeline,
      });
    }
  }
}

async function runInteraction(interaction, scopeEl, root, track, gsapContext, splits, lifecycle) {
  const scenes = await loadScenes(interaction);
  const context = { root, scopeEl, scenes, triggerEl: null, splits, track };
  const hasWithin = interaction.actions.some((action) => action.targets.some((target) => target.within));
  const triggers = interaction.triggers.filter((trigger) => trigger.type !== 'load');
  const loads = interaction.triggers.some((trigger) => trigger.type === 'load');

  gsapContext.add(() => {
    // Relative targets make one timeline per trigger element; otherwise one shared timeline drives all triggers.
    const instances =
      hasWithin && triggers.length
        ? queryAll(scopeEl, triggers[0].target.selector).map((triggerEl) => ({ triggerEl }))
        : [{ triggerEl: null }];

    for (const { triggerEl } of instances) {
      const instanceContext = { ...context, triggerEl };
      const timeline = buildTimeline(interaction, instanceContext);
      if (hasScroll(interaction)) lifecycle.scrolls.push(timeline);
      const state = { open: false };
      if (loads) {
        timeline.play();
        lifecycle.loads.push(timeline);
      }

      for (const trigger of triggers) {
        const elements = triggerEl ? [triggerEl] : queryAll(scopeEl, trigger.target.selector);
        bindTrigger(trigger, elements, timeline, state, track);
      }
    }
  });
}

/**
 * Starts every interaction that applies to the current breakpoint inside `root`.
 * Returns a teardown function.
 */
export function mountInteractions(root) {
  let version = 0;
  let breakpoint = null;
  let teardown = () => {};

  const build = async () => {
    const token = ++version;
    teardown();
    await pageSettled();
    if (token !== version) return;
    breakpoint = currentBreakpoint();

    const cleanups = [];
    const track = (cleanup) => cleanups.push(cleanup);
    const splits = new Map();
    const lifecycle = { loads: [], scrolls: [] };
    const gsapContext = gsap.context(() => {});
    const finish = () => {
      cleanups.forEach((cleanup) => cleanup());
      gsapContext.revert();
    };

    try {
      // Toggles and hovers set their start states first; scroll-driven timelines measure resting sizes after.
      const ordered = [...interactions].sort((a, b) => hasScroll(a) - hasScroll(b));
      for (const interaction of ordered) {
        if (interaction.disabledOn.includes(breakpoint)) continue;
        const scopes =
          interaction.scope.type === 'component'
            ? Array.from(root.querySelectorAll(`[data-component-id="${interaction.scope.componentId}"]`))
            : [root];
        for (const scopeEl of scopes) {
          await runInteraction(interaction, scopeEl, root, track, gsapContext, splits, lifecycle);
          if (token !== version) {
            finish();
            return;
          }
        }
      }
      teardown = finish;
      // Scroll timelines record their start values when they first render. Load animations set the hero and
      // other elements to their start states at that moment, so re-read the settled layout once they finish.
      Promise.all(
        lifecycle.loads.map((timeline) => new Promise((resolve) => timeline.eventCallback('onComplete', resolve))),
      ).then(() => {
        if (token !== version) return;
        lifecycle.scrolls.forEach((timeline) => timeline.invalidate());
        ScrollTrigger.refresh();
      });
    } catch (error) {
      finish();
      console.error('Interactions could not be set up.', error);
    } finally {
      document.documentElement.classList.remove('motion-pending');
    }
  };

  const queries = Object.values(BREAKPOINTS).map((query) => window.matchMedia(query));
  const onBreakpointChange = () => {
    if (currentBreakpoint() !== breakpoint) build();
  };
  queries.forEach((query) => query.addEventListener('change', onBreakpointChange));
  build();

  return () => {
    version++;
    queries.forEach((query) => query.removeEventListener('change', onBreakpointChange));
    teardown();
    teardown = () => {};
  };
}
