import { pinnedMotion, type Gsap } from '~/scripts/motion';
import { addWords, onArrival } from '~/scripts/reveal';

export const animateContact = (root: HTMLElement) =>
  pinnedMotion((gsap) => {
    const get = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const content = get('content');

    // Comes closer while the photo above moves away.
    gsap.fromTo(
      content,
      { scale: 0.8, opacity: 0.6 },
      {
        scale: 1,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top bottom', end: 'max', scrub: true },
      },
    );

    return onArrival(reveal(gsap, get), { trigger: content, start: 0.72 });
  });

function reveal(gsap: Gsap, get: (name: string) => HTMLElement) {
  const timeline = gsap.timeline({ paused: true });
  const logo = get('logo');
  const letters = get('phone').querySelectorAll('[data-letter]');
  const call = get('call');

  // The moon rises like the sun did in the residence.
  gsap.set(logo, { clipPath: 'inset(0% 0% 100% 0%)', y: '60%' });
  timeline.to(
    logo,
    { clipPath: 'inset(0% 0% 0% 0%)', y: '0%', duration: 1.4, ease: 'power3.out' },
    0,
  );

  addWords(gsap, timeline, get('title'), { each: 0.06, duration: 1.3, at: 0.15 });

  gsap.set(letters, { yPercent: 135, rotation: 14, transformOrigin: '0% 100%' });
  timeline.to(
    letters,
    { yPercent: 0, rotation: 0, duration: 1.4, stagger: 0.035, ease: 'expo.out' },
    0.35,
  );

  addWords(gsap, timeline, get('address'), { each: 0.03, duration: 1, at: 0.8 });

  // Only faded, not hidden, so the keyboard can still reach the link.
  gsap.set(call, { opacity: 0, y: 24 });
  return timeline.to(call, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 1.05);
}
