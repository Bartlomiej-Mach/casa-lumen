import { pinnedMotion, PINNED_QUERY, type Gsap } from '~/scripts/motion';
import { addWords, onArrival } from '~/scripts/reveal';

/** The page scroll moves the scene to the side. Same condition as `sideways` in the styles. */
export const SIDEWAYS_QUERY = `${PINNED_QUERY} and (width >= 64rem) and (aspect-ratio >= 4/3)`;
const STACKED_QUERY = `${PINNED_QUERY} and ((width < 64rem) or (aspect-ratio < 4/3))`;

/** Drift in px of the 1080 px high frame: how much an element moves apart from the scene. */
const LINE_DRIFT = [160, 420, 60];
const NEAR_FLOWERS = 260;

export function animateResidence(root: HTMLElement) {
  const parts = getParts(root);
  const stops = [
    pinnedMotion((gsap) => {
      growFlowers(gsap, parts);
      return onArrival(revealIntro(gsap, parts), { trigger: parts.intro, start: 0.45 });
    }),
    pinnedMotion((gsap) => moveSideways(gsap, parts), SIDEWAYS_QUERY),
    pinnedMotion((gsap) => {
      drawRoute(gsap, parts, { start: 'top 80%', end: 'bottom 70%' });
      return revealCoast(gsap, parts, { lines: [0.8, 0.72, 0.64], photo: 0.72, text: 0.8 });
    }, STACKED_QUERY),
  ];
  return () => stops.forEach((stop) => stop());
}

type Parts = ReturnType<typeof getParts>;

function getParts(root: HTMLElement) {
  const get = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const getAll = (name: string) => [...root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)];

  return {
    root,
    stage: get('stage'),
    track: get('track'),
    intro: get('intro'),
    introLogo: get('intro-logo'),
    startFlowers: get('start-flowers'),
    middleFlowers: get('middle-flowers'),
    endFlowers: get('end-flowers'),
    coastTitle: get('coast-title'),
    coastLines: getAll('coast-line'),
    photo: get('photo'),
    photoFrame: get('photo-frame'),
    coastText: get('coast-text'),
    coastLink: get('coast-link'),
    places: get('places'),
    placesLines: getAll('places-line'),
    route: root.querySelector<HTMLElement>('[data-route]')!,
  };
}

/** One pixel of page scroll moves the scene by one pixel, with a short rest at both ends. */
function getSizes({ root, stage, track }: Pick<Parts, 'root' | 'stage' | 'track'>) {
  const travel = track.offsetWidth - stage.offsetWidth;
  return { travel, rest: (root.offsetHeight - stage.offsetHeight - travel) / 2 };
}

/** Page position that brings an element of the sideways scene to the middle of the screen. */
export function getScrollTo(root: HTMLElement, element: Element) {
  const parts = getParts(root);
  const { travel, rest } = getSizes(parts);
  const box = element.getBoundingClientRect();
  const middle = box.left + box.width / 2 - parts.track.getBoundingClientRect().left;
  const x = Math.min(Math.max(middle - parts.stage.offsetWidth / 2, 0), travel);
  return root.getBoundingClientRect().top + window.scrollY + rest + x;
}

/** Moves the wrappers of the flowers; the drift to the side moves the flowers inside them. */
function growFlowers(gsap: Gsap, { root, startFlowers, middleFlowers }: Parts) {
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: root, start: 'top 90%', end: 'top top', scrub: true },
    })
    .from(startFlowers.parentElement, { yPercent: -70, rotation: -10 }, 0)
    .from(middleFlowers.parentElement, { yPercent: 45, rotation: 8 }, 0);
}

function revealIntro(gsap: Gsap, { intro, introLogo }: Parts) {
  const timeline = gsap.timeline({ paused: true });
  const [label, text] = intro.querySelectorAll('p');

  addWords(gsap, timeline, label!, { each: 0.06, duration: 0.9, at: 0 });
  addWords(gsap, timeline, intro.querySelector('h2')!, { each: 0.055, duration: 1.3, at: 0.12 });
  addWords(gsap, timeline, text!, { each: 0.016, duration: 1, at: 0.65 });

  // The logo comes up like the sun over the horizon.
  gsap.set(introLogo, { clipPath: 'inset(0% 0% 100% 0%)', y: '100%' });
  return timeline.to(
    introLogo,
    { clipPath: 'inset(0% 0% 0% 0%)', y: '0%', duration: 1.4, ease: 'power3.out' },
    0.9,
  );
}

/** Where each part starts, see onArrival(). */
interface CoastPlaces {
  lines: number[];
  photo: number;
  text: number;
  isSideways?: boolean;
}

function revealCoast(
  gsap: Gsap,
  parts: Parts,
  { lines, photo, text, isSideways = false }: CoastPlaces,
) {
  const { coastTitle, coastLines, photoFrame, coastText, coastLink } = parts;

  // Each line has its own start, because they drift in from different distances.
  const stops = coastLines.map((line, index) => {
    const letters = line.querySelectorAll('[data-letter]');
    gsap.set(letters, { yPercent: 135, rotation: 14, transformOrigin: '0% 100%' });
    const rise = gsap
      .timeline({ paused: true })
      .to(letters, { yPercent: 0, rotation: 0, duration: 1.4, stagger: 0.05, ease: 'expo.out' });
    return onArrival(rise, { trigger: coastTitle, start: lines[index]!, isSideways });
  });

  // The shape of the logo: an arch rises from below, then opens into the whole photo.
  const round = `${photoFrame.offsetWidth / 2}px`;
  const image = photoFrame.querySelector('img');
  gsap.set(photoFrame, { '--photo-top': '100%', '--photo-round': round });
  gsap.set(image, { scale: 1.35 });
  const open = gsap
    .timeline({ paused: true })
    .to(photoFrame, { '--photo-top': '0%', duration: 1.3, ease: 'power2.inOut' }, 0)
    .to(image, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0.2)
    .to(photoFrame, { '--photo-round': '0px', duration: 1.1, ease: 'power3.inOut' }, 0.95);
  stops.push(onArrival(open, { trigger: photoFrame, start: photo, isSideways }));

  const tell = gsap.timeline({ paused: true });
  addWords(gsap, tell, coastText.querySelector('h4')!, { each: 0.07, duration: 1.3, at: 0 });
  addWords(gsap, tell, coastText.querySelector('p')!, { each: 0.016, duration: 1, at: 0.45 });
  // Only faded, not hidden, so the keyboard can still reach the link.
  gsap.set(coastLink, { opacity: 0, y: 24 });
  tell.to(coastLink, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.8);
  stops.push(onArrival(tell, { trigger: coastText, start: text, isSideways }));

  return () => stops.forEach((stop) => stop());
}

function moveSideways(gsap: Gsap, parts: Parts) {
  const { root, stage, track } = parts;
  const px = (value: number) => () => (value * stage.offsetHeight) / 1080;
  const getTravel = () => getSizes(parts).travel;
  const getRest = () => getSizes(parts).rest;

  const scene = gsap.to(track, {
    x: () => -getTravel(),
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: () => `top+=${getRest()} top`,
      end: () => `+=${getTravel()}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  // Everything below is timed by the place of an element on the screen, not by the page scroll.
  const during = (trigger: Element, start: string, end: string) => ({
    trigger,
    containerAnimation: scene,
    start,
    end,
    scrub: true,
    invalidateOnRefresh: true,
  });

  const leave = {
    ease: 'none',
    scrollTrigger: during(parts.middleFlowers, 'left 82%', 'right left'),
  };
  gsap.to(parts.middleFlowers, { x: px(-NEAR_FLOWERS), ...leave });

  // Lines start apart and meet, as drawn in Figma, when the title is in the middle.
  parts.coastLines.forEach((line, index) => {
    gsap.from(line, {
      x: px(LINE_DRIFT[index]!),
      ease: 'none',
      scrollTrigger: during(parts.coastTitle, 'left right', 'center center'),
    });
  });

  // The photo is further away than its frame.
  gsap.fromTo(
    parts.photo,
    { xPercent: -7.5 },
    {
      xPercent: 7.5,
      ease: 'none',
      scrollTrigger: during(parts.photo.parentElement!, 'left right', 'right left'),
    },
  );

  gsap.from(parts.placesLines, {
    x: (index: number) => px(200 + index * 200)(),
    ease: 'none',
    scrollTrigger: during(parts.places, 'left 80%', 'left left'),
  });
  gsap.from(parts.endFlowers, {
    x: px(NEAR_FLOWERS),
    rotation: -8,
    ease: 'none',
    scrollTrigger: during(parts.places, 'left 60%', 'left left'),
  });
  drawRoute(gsap, parts, during(parts.places, 'left 55%', 'left left'));

  return revealCoast(gsap, parts, {
    lines: [0.76, 0.56, 0.7],
    photo: 0.8,
    text: 0.78,
    isSideways: true,
  });
}

/** Draws the line and lets each place appear when the line gets there. */
function drawRoute(gsap: Gsap, { route }: Parts, scrollTrigger: ScrollTrigger.Vars) {
  const timeline = gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: route, scrub: true, ...scrollTrigger },
    })
    .fromTo(route, { '--drawn': 0 }, { '--drawn': 1, duration: 1 });

  route.querySelectorAll<HTMLElement>('li').forEach((place) => {
    const reached = Number(place.style.getPropertyValue('--along'));
    timeline
      .from(place.querySelector('[data-route-dot]'), { scale: 0, duration: 0.06 }, reached - 0.02)
      .from(
        place.querySelector('[data-route-label]'),
        { opacity: 0, y: 16, duration: 0.07 },
        reached,
      );
  });
}
