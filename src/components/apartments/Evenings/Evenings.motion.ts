import { pinnedMotion, type Gsap, type ScrollTriggerStatic } from '~/scripts/motion';
import { EXIT_SCREENS, getExitSide } from '~/scripts/photo-exit';
import { addWords, onArrival } from '~/scripts/reveal';

// Shares of the screen, from the Figma frames.
/** Place of the title when the photo fills the screen. */
const TITLE_PLACE = 0.438;
/** Share of the scroll the title makes up for: almost still on the way in, slower than the photo after. */
const TITLE_DRIFT_IN = 0.76;
const TITLE_DRIFT_OUT = 0.45;
/** Where the title starts to fade, so it is gone before it would slide under the header. */
const TITLE_FADE = 0.25;

export const animateEvenings = (root: HTMLElement) =>
  pinnedMotion((gsap, scrollTrigger) => {
    const get = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const parts = { root, window: get('window'), photo: get('photo'), text: get('text') };

    drift(gsap, scrollTrigger, parts);
    const stopTitle = onArrival(revealTitle(gsap, parts.text, get('subtitle')), {
      trigger: root,
      start: 0.7,
    });

    // Drawn on scroll, so GSAP does not know these styles when it cleans up.
    return () => {
      stopTitle();
      gsap.set([parts.window, parts.photo, parts.text], { clearProps: 'all' });
    };
  });

interface Parts {
  root: HTMLElement;
  window: HTMLElement;
  photo: HTMLElement;
  text: HTMLElement;
}

/** Draws everything from the scroll position alone, like the architecture on the home page. */
function drift(gsap: Gsap, scrollTrigger: ScrollTriggerStatic, parts: Parts) {
  const { root, window: frame, photo, text } = parts;
  const { clamp } = gsap.utils;

  const measure = () => ({
    screen: window.innerHeight,
    height: root.offsetHeight,
    spare: photo.offsetHeight - root.offsetHeight,
    titleTop: text.offsetTop,
    endSide: parseFloat(getComputedStyle(root).getPropertyValue('--end-side')),
  });
  let sizes = measure();

  const draw = () => {
    const { screen, height, spare, titleTop, endSide } = sizes;
    const scrolled = -root.getBoundingClientRect().top;

    // The photo is held by its lower edge and slides down by what it is taller.
    gsap.set(photo, { y: spare * clamp(0, 1, (scrolled + screen) / (height + screen)) });

    const titleDrift = scrolled * (scrolled < 0 ? TITLE_DRIFT_IN : TITLE_DRIFT_OUT);
    const place = screen * TITLE_PLACE + titleDrift;
    gsap.set(text, {
      y: place - titleTop,
      opacity: clamp(0, 1, (place - scrolled) / (screen * TITLE_FADE)),
    });

    const exit = clamp(0, 1, (scrolled + screen - height) / (screen * EXIT_SCREENS));
    gsap.set(frame, { '--edge-side': `${getExitSide(exit, endSide)}%` });
  };

  scrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    end: 'bottom top',
    onRefresh: () => {
      sizes = measure();
      draw();
    },
    onUpdate: draw,
  });
  draw();
}

function revealTitle(gsap: Gsap, text: HTMLElement, subtitle: HTMLElement) {
  const timeline = gsap.timeline({ paused: true });
  const letters = text.querySelectorAll('[data-letter]');

  gsap.set(letters, { yPercent: 135, rotation: 8, transformOrigin: '0% 100%' });
  timeline.to(
    letters,
    { yPercent: 0, rotation: 0, duration: 1.5, stagger: 0.05, ease: 'expo.out' },
    0,
  );
  addWords(gsap, timeline, subtitle, { each: 0.08, duration: 1.2, at: 0.8 });
  return timeline;
}
