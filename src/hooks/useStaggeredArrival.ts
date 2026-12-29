import { useEffect, type RefObject } from 'react';

/** Time between two items that enter the screen together. */
const STEP = 90;

/**
 * Lets the children of a list come in one after another when they enter the screen on the way down.
 * An item gets data-arrival="play" with its --delay, or "still" when the visitor meets it from below.
 * The styles hide items without data-arrival and hold the animation.
 * `firstDelay` leaves time for what comes in above the list when the page opens.
 */
export function useStaggeredArrival(list: RefObject<HTMLElement | null>, firstDelay = 0) {
  // After every render, because filters bring new items.
  useEffect(() => {
    const waiting = list.current?.querySelectorAll<HTMLElement>(':scope > :not([data-arrival])');
    if (!waiting?.length) return;

    const isFirst = !list.current!.querySelector(':scope > [data-arrival]');
    let wait = isFirst ? firstDelay : 0;

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          if (!isIntersecting) continue;
          const item = target as HTMLElement;
          const isFromBelow = boundingClientRect.top < 0;
          if (!isFromBelow) item.style.setProperty('--delay', `${wait + order++ * STEP}ms`);
          item.dataset.arrival = isFromBelow ? 'still' : 'play';
          observer.unobserve(item);
        }
        wait = 0;
      },
      { rootMargin: '0px 0px -5%' },
    );
    waiting.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  });
}
