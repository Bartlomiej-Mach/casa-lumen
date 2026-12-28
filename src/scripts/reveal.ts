import type { Gsap } from '~/scripts/motion';

interface Arrival {
  trigger: Element;
  /** Share of the screen: the animation starts when the edge of the trigger has come this far in. */
  start: number;
  /** In a scene that moves sideways the left edge counts, elsewhere the top one. */
  isSideways?: boolean;
  /** Holds the animation back while something else still covers the trigger. */
  isReady?: () => boolean;
}

const checks = new Set<() => void>();
let frame = 0;

const checkAll = () => {
  frame = 0;
  checks.forEach((check) => check());
};
// One frame later, when ScrollTrigger has moved the scenes to their new places.
const schedule = () => {
  frame ||= requestAnimationFrame(() => (frame = requestAnimationFrame(checkAll)));
};

/**
 * Plays an animation each time the visitor scrolls down to it. On the way up the content is simply
 * there; it gets ready for the next visit only when it is off the screen, like the slides of Carousel.
 *
 * It looks where the element really is. Positions measured in advance, as ScrollTrigger does it, are
 * wrong inside a pinned section when the page is reloaded halfway down, and the text stayed hidden.
 * Returns a function that stops watching.
 */
export function onArrival(
  animation: gsap.core.Timeline,
  { trigger, start, isSideways = false, isReady = () => true }: Arrival,
) {
  let isPlayed = false;

  const check = () => {
    const box = trigger.getBoundingClientRect();
    const place = isSideways ? box.left / window.innerWidth : box.top / window.innerHeight;

    if (!isPlayed && place <= start && isReady()) {
      isPlayed = true;
      animation.play();
    } else if (isPlayed && place >= 1) {
      isPlayed = false;
      animation.pause(0);
    }
  };

  if (!checks.size) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
  }
  checks.add(check);
  schedule();

  return () => {
    checks.delete(check);
    if (checks.size) return;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
  };
}

/** Lets the words of a text slide out from behind an invisible edge, one after another. */
export function addWords(
  gsap: Gsap,
  timeline: gsap.core.Timeline,
  text: Element,
  vars: { each: number; duration: number; at: number },
) {
  const words = text.querySelectorAll('[data-word]');
  // Set at once: in a timeline only the first element of a stagger would be hidden from the start.
  gsap.set(words, { yPercent: 140 });
  timeline.to(
    words,
    { yPercent: 0, duration: vars.duration, stagger: vars.each, ease: 'expo.out' },
    vars.at,
  );
}
