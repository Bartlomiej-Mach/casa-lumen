import { pinnedMotion, type Gsap } from '~/scripts/motion';

/** Same condition as the wide-frame mixin. */
const WIDE_QUERY = '(min-width: 64rem) and (min-aspect-ratio: 4/3)';

/** Where the top of the small arch pauses its rise and starts to grow: y 640 of 1080 in Figma. */
const FIRST_STOP = 0.5926;
/** Centre of the logo below the top of the small arch, as a share of the arch radius. */
const LOGO_DEPTH = 0.836;
/** 144 px on the small arch, 120 px on the full dome. */
const LOGO_START = 1.2;
/** Size of the hero photo by the time the arch covers it. */
const PHOTO_ZOOM = 1.3;

type Part = 'root' | 'stage' | 'arch' | 'content' | 'dome' | 'details' | 'logo' | 'line' | 'label';
type Parts = Record<Part, HTMLElement> & { arc: SVGGElement };

/** Ties the arch to the scroll. Returns a function that removes it. */
export const animateArch = (parts: Parts) => pinnedMotion((gsap) => buildTimeline(gsap, parts));

function buildTimeline(gsap: Gsap, parts: Parts) {
  const { root, stage, arch, content, dome, arc, details, logo, line, label } = parts;
  const letters = arc.querySelectorAll('[data-letter]');
  const domes = [arch, dome];
  // On upright screens the hero text is still in view when the arch arrives.
  const opening = root.closest('[data-opening]');
  const heroPhoto = opening?.querySelector('[data-hero-photo]') ?? null;
  const heroPoints = opening?.querySelector('[data-hero-points]') ?? null;
  const heroText = opening?.querySelector('[data-hero-text]') ?? null;

  // Measured again on every refresh. offset* ignores transforms, so it gives the resting layout.
  const screen = () => stage.offsetHeight;
  const archTop = () => arch.offsetTop;
  const radius = () => arch.offsetWidth / 2;
  const readNumber = (name: string) => Number(getComputedStyle(root).getPropertyValue(name));
  const startScale = () => readNumber('--arch-start');
  const zoomLength = () => screen() * readNumber('--zoom-screens');
  const archLength = () => screen() * readNumber('--arch-screens');
  const logoOffset = (top: number) =>
    top +
    LOGO_DEPTH * radius() * startScale() -
    (details.offsetTop + logo.offsetTop + logo.offsetHeight / 2);
  const firstStop = () => content.offsetHeight * FIRST_STOP;
  // The smallest circle around the centre of the screen that also covers its corners.
  const coverRadius = () => Math.hypot(stage.offsetWidth, screen()) * 0.51;

  gsap.set([arch, content], { visibility: 'visible' });
  gsap.set(letters, { fillOpacity: 0 });
  gsap.set(line, { scaleY: 0 });
  gsap.set(label, { opacity: 0, y: 16 });

  // The photo grows alone at first and keeps growing until the arch has covered it,
  // so the movement never stops halfway. The points stay where they are.
  gsap.fromTo(
    heroPhoto,
    { scale: 1 },
    {
      scale: PHOTO_ZOOM,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${zoomLength() + archLength() * 0.9}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );

  // The arch. 100 units = one screen of scrolling.
  gsap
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
    // 1. A small arch with the logo rises from below.
    .fromTo(
      domes,
      { scale: startScale, y: () => screen() - archTop() },
      { y: () => firstStop() - archTop(), duration: 45 },
      0,
    )
    .fromTo(
      logo,
      { scale: LOGO_START, y: () => logoOffset(screen()) },
      { y: () => logoOffset(firstStop()), duration: 45 },
      0,
    )
    // Where cards open at the bottom of the screen, the arch would lie on them, so the points
    // leave when it arrives. Wide screens keep them.
    .to(
      heroPoints,
      { autoAlpha: () => (window.matchMedia(WIDE_QUERY).matches ? 1 : 0), duration: 12 },
      0,
    )
    .to(heroText, { autoAlpha: 0, duration: 35 }, 10)
    // 2. It opens into a dome and the title runs along its edge.
    .to(domes, { scale: 1, duration: 60, ease: 'sine.inOut' }, 45)
    .to([...domes, logo], { y: 0, duration: 60, ease: 'sine.out' }, 45)
    .to(logo, { scale: 1, duration: 60, ease: 'sine.inOut' }, 45)
    .fromTo(
      arc,
      { rotation: -16, svgOrigin: '1000 1000' },
      { rotation: 0, duration: 62, ease: 'sine.out' },
      55,
    )
    .to(letters, { fillOpacity: 1, duration: 14, stagger: { amount: 36 } }, 62)
    .to(line, { scaleY: 1, duration: 22, ease: 'sine.out' }, 90)
    .to(label, { opacity: 1, y: 0, duration: 16 }, 104)
    // 3. After a short pause it fills the screen, while the title leaves with the scroll
    // and the slider comes in right behind it.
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
}
