import { pinnedMotion, type Gsap } from '~/scripts/motion';

/** Where the top of the small arch pauses its rise and starts to grow: y 640 of 1080 in Figma. */
const FIRST_STOP = 0.5926;

/** What a section gets to add its own movements to the arch. */
export interface ArchScene {
  gsap: Gsap;
  root: HTMLElement;
  /**
   * 100 units are one screen of scrolling. The small arch rises from 0 to 45, opens until 105,
   * and from 140 it fills the screen while the content leaves.
   */
  timeline: gsap.core.Timeline;
  getPart: (name: string) => HTMLElement;
  // Measured again on every refresh. offset* ignores transforms, so it gives the resting layout.
  /** Height of the stage. */
  screen: () => number;
  /** Radius of the full dome. */
  radius: () => number;
  /** Size of the arch when it first appears, compared with the full dome. */
  startScale: () => number;
  /** Where the small arch stops, from the top of the screen. */
  firstStop: () => number;
  /** Scroll before the arch appears, and with it, in px. */
  zoomLength: () => number;
  archLength: () => number;
}

export type AddContent = (scene: ArchScene) => void;

/** Ties the arch to the scroll. Returns a function that removes it. */
export const animateArch = (root: HTMLElement, addContent: AddContent) =>
  pinnedMotion((gsap) => buildTimeline(gsap, root, addContent));

function buildTimeline(gsap: Gsap, root: HTMLElement, addContent: AddContent) {
  const findPart = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`);
  const getPart = (name: string) => findPart(name)!;
  const [stage, arch, content, line] = ['stage', 'arch', 'content', 'line'].map(getPart) as [
    HTMLElement,
    HTMLElement,
    HTMLElement,
    HTMLElement,
  ];
  const label = findPart('label');
  const dome = findPart('dome');
  const domes = dome ? [arch, dome] : [arch];

  const readNumber = (name: string) => Number(getComputedStyle(root).getPropertyValue(name));
  const screen = () => stage.offsetHeight;
  const archTop = () => arch.offsetTop;
  const radius = () => arch.offsetWidth / 2;
  const startScale = () => readNumber('--arch-start');
  const zoomLength = () => screen() * readNumber('--zoom-screens');
  const archLength = () => screen() * readNumber('--arch-screens');
  const firstStop = () => content.offsetHeight * FIRST_STOP;
  // The smallest circle around the centre of the screen that also covers its corners.
  const coverRadius = () => Math.hypot(stage.offsetWidth, screen()) * 0.51;

  gsap.set([arch, content], { visibility: 'visible' });
  gsap.set(line, { scaleY: 0 });
  if (label) gsap.set(label, { opacity: 0, y: 16 });

  const timeline = gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root,
        start: () => `top+=${zoomLength()} top`,
        end: () => `+=${archLength()}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
    // 1. A small arch rises from below.
    .fromTo(
      domes,
      { scale: startScale, y: () => screen() - archTop() },
      { y: () => firstStop() - archTop(), duration: 45 },
      0,
    )
    // 2. It opens into a dome.
    .to(domes, { scale: 1, duration: 60, ease: 'sine.inOut' }, 45)
    .to(domes, { y: 0, duration: 60, ease: 'sine.out' }, 45)
    .to(line, { scaleY: 1, duration: 22, ease: 'sine.out' }, 90)
    // 3. After a short pause it fills the screen, while the title leaves with the scroll
    // and the next section comes in right behind it.
    .to(
      arch,
      {
        scale: () => coverRadius() / radius(),
        y: () => screen() / 2 - coverRadius() - archTop(),
        duration: 75,
        // Sets off faster than the title, which would otherwise catch up with the edge.
        ease: 'sine.out',
      },
      140,
    )
    // Starts slowly and has faded out before it speeds up, so the title stays inside the arch.
    // On upright screens the arch has little way to go and a steady pace would overtake its edge.
    .to(content, { y: () => -screen(), duration: 100, ease: 'power1.in' }, 140)
    .to(content, { opacity: 0, duration: 28 }, 144);
  if (label) timeline.to(label, { opacity: 1, y: 0, duration: 16 }, 104);

  addContent({
    gsap,
    root,
    timeline,
    getPart,
    screen,
    radius,
    startScale,
    firstStop,
    zoomLength,
    archLength,
  });
}
