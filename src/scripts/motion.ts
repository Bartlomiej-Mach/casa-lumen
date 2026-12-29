import type Lenis from 'lenis';

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Promise<Lenis | null> | undefined;

/**
 * Smooth scroll for mouse and trackpad only. Phones keep native scrolling,
 * and the library is never downloaded there or with reduced motion.
 */
export function initSmoothScroll() {
  lenis ??= createLenis();
  return lenis;
}

async function createLenis() {
  const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!hasMouse || prefersReducedMotion()) return null;

  const { default: Lenis } = await import('lenis');
  return new Lenis({ autoRaf: true, anchors: true });
}

/** Loads GSAP on demand, so only pages with scroll animations pay for it. */
export async function loadGsap() {
  const [{ gsap }, { ScrollTrigger }, smoothScroll] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    initSmoothScroll(),
  ]);

  gsap.registerPlugin(ScrollTrigger);
  smoothScroll?.on('scroll', ScrollTrigger.update);
  watchRotation(ScrollTrigger);

  return { gsap, ScrollTrigger };
}

let isRotationWatched = false;

/**
 * On touch screens ScrollTrigger ignores a return to the width it started with, so after turning
 * the phone and turning it back every scene would keep the positions of the other layout.
 */
function watchRotation(scrollTrigger: { isTouch: number; refresh: () => void }) {
  if (isRotationWatched || !scrollTrigger.isTouch) return;
  isRotationWatched = true;

  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener('resize', () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => scrollTrigger.refresh(), 200);
  });
}

/** Measures the scroll animations again after the content of the page has changed its height. */
export function refreshScrollScenes() {
  // `true` waits until the visitor stops scrolling.
  void loadGsap().then(({ ScrollTrigger }) => ScrollTrigger.refresh(true));
}

/** Scrolls the page to a position in px, through Lenis where it runs. */
export async function scrollPageTo(top: number, isInstant = false) {
  const smoothScroll = await initSmoothScroll();
  if (smoothScroll) smoothScroll.scrollTo(top, { immediate: isInstant, duration: 1.4 });
  else
    window.scrollTo({ top, behavior: isInstant || prefersReducedMotion() ? 'instant' : 'smooth' });
}

/** Holds the smooth scroll while something covers the page. */
export async function pauseSmoothScroll(isPaused: boolean) {
  const smoothScroll = await initSmoothScroll();
  if (isPaused) smoothScroll?.stop();
  else smoothScroll?.start();
}

export type Gsap = Awaited<ReturnType<typeof loadGsap>>['gsap'];
export type ScrollTriggerStatic = Awaited<ReturnType<typeof loadGsap>>['ScrollTrigger'];

/** Same condition as the `pinned` mixin, which lays the scenes out. */
export const PINNED_QUERY = '(prefers-reduced-motion: no-preference) and (scripting: enabled)';

/** Runs `build` while pinned scenes are on; it may return its own clean-up. Returns a function that removes the animation. */
export function pinnedMotion(
  build: (gsap: Gsap, scrollTrigger: ScrollTriggerStatic) => void | (() => void),
  query = PINNED_QUERY,
) {
  let isCancelled = false;
  let revert = () => {};

  // Browsers that do not know this query get the still layout, so they need no animation.
  if (window.matchMedia('(scripting: enabled)').matches) {
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (isCancelled) return;
      const media = gsap.matchMedia();
      media.add(query, () => build(gsap, ScrollTrigger));
      revert = () => media.revert();
    });
  }

  return () => {
    isCancelled = true;
    revert();
  };
}
