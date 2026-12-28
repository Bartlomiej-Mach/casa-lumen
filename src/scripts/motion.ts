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

  return { gsap, ScrollTrigger };
}

/** Scrolls the page to a position in px, through Lenis where it runs. */
export async function scrollPageTo(top: number, isInstant = false) {
  const smoothScroll = await initSmoothScroll();
  if (smoothScroll) smoothScroll.scrollTo(top, { immediate: isInstant, duration: 1.4 });
  else window.scrollTo({ top, behavior: isInstant ? 'instant' : 'smooth' });
}

export type Gsap = Awaited<ReturnType<typeof loadGsap>>['gsap'];
export type ScrollTriggerStatic = Awaited<ReturnType<typeof loadGsap>>['ScrollTrigger'];

/** Same condition as the `pinned` mixin, which lays the scenes out. */
export const PINNED_QUERY = '(prefers-reduced-motion: no-preference) and (scripting: enabled)';

/** Runs `build` while pinned scenes are on. Returns a function that removes the animation. */
export function pinnedMotion(
  build: (gsap: Gsap, scrollTrigger: ScrollTriggerStatic) => void,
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
