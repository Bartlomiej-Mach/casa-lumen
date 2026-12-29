import { pinnedMotion } from '~/scripts/motion';
import { onArrival } from '~/scripts/reveal';

/** The street to the office draws itself from the roundabout to the sea, then the names come in. */
export const animateMap = (root: HTMLElement) =>
  pinnedMotion((gsap) => {
    const get = (name: string) => root.querySelector(`[data-part="${name}"]`)!;
    const names = root.querySelectorAll('[data-part="name"]');
    // The path in the file has a length of 1000, because GSAP rounds to whole pixels. These styles pass into the <use> of the icon.
    const street = get('street');

    gsap.set(street, { strokeDasharray: '1000 2000', strokeDashoffset: -1010 });
    gsap.set(names, { opacity: 0, y: 12 });
    gsap.set(get('card'), { opacity: 0, y: 24, scale: 0.8, transformOrigin: '50% 100%' });

    const timeline = gsap
      .timeline({ paused: true })
      .to(street, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0.2)
      .to(get('card'), { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'expo.out' }, 1.1)
      .to(names, { opacity: 1, y: 0, duration: 1, stagger: 0.09, ease: 'expo.out' }, 1.3);

    return onArrival(timeline, { trigger: get('office'), start: 0.85 });
  });
