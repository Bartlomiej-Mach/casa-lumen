import type { AddContent } from '~/components/layout/RisingArch/RisingArch.motion';

/** Same condition as the wide-frame mixin. */
const WIDE_QUERY = '(min-width: 64rem) and (min-aspect-ratio: 4/3)';

/** Centre of the logo below the top of the small arch, as a share of the arch radius. */
const LOGO_DEPTH = 0.836;
/** 144 px on the small arch, 120 px on the full dome. */
const LOGO_START = 1.2;
/** Size of the hero photo by the time the arch covers it. */
const PHOTO_ZOOM = 1.3;

/** The hero grows under the arch, the logo rides on it and the title runs along its edge. */
export const addReasons: AddContent = (scene) => {
  const { gsap, root, timeline, getPart, screen, radius, startScale, firstStop } = scene;
  const details = getPart('details');
  const logo = getPart('logo');
  const arc = getPart('dome').querySelector('g')!;
  const letters = arc.querySelectorAll('[data-letter]');
  // On upright screens the hero text is still in view when the arch arrives.
  const opening = root.closest('[data-opening]');
  const heroPhoto = opening?.querySelector('[data-hero-photo]') ?? null;
  const heroPoints = opening?.querySelector('[data-hero-points]') ?? null;
  const heroText = opening?.querySelector('[data-hero-text]') ?? null;

  const logoOffset = (top: number) =>
    top +
    LOGO_DEPTH * radius() * startScale() -
    (details.offsetTop + logo.offsetTop + logo.offsetHeight / 2);

  gsap.set(letters, { fillOpacity: 0 });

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
        end: () => `+=${scene.zoomLength() + scene.archLength() * 0.9}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );

  timeline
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
    .to(logo, { y: 0, duration: 60, ease: 'sine.out' }, 45)
    .to(logo, { scale: 1, duration: 60, ease: 'sine.inOut' }, 45)
    .fromTo(
      arc,
      { rotation: -16, svgOrigin: '1000 1000' },
      { rotation: 0, duration: 62, ease: 'sine.out' },
      55,
    )
    .to(letters, { fillOpacity: 1, duration: 14, stagger: { amount: 36 } }, 62);
};
