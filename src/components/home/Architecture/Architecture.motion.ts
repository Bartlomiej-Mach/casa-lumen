import { pinnedMotion, PINNED_QUERY, type Gsap, type ScrollTriggerStatic } from '~/scripts/motion';
import { addWords, onArrival } from '~/scripts/reveal';

/** How far the flowers leave to the side, in px of the Figma frame. */
const CURTAIN_TRAVEL = 1050;
/** How much further in they are while the section scrolls into view. */
const CURTAIN_START = 110;
/** Size of the title inside the small photo. */
const TITLE_ZOOM = 0.77;
/** Share of the title that shows inside the small photo when the section stops. */
const TITLE_VISIBLE = 0.66;
/** Part of the pinned scroll that opens the photo. The rest is a pause to look at it. */
const OPEN_SHARE = 0.91;
/** Share of the screen that the photo travels while it shrinks: the contact with the footer. */
const EXIT_SCREENS = 0.88;

export const animateArchitecture = (root: HTMLElement) =>
  pinnedMotion((gsap, scrollTrigger) => {
    const parts = getParts(root);
    openPhoto(gsap, scrollTrigger, parts);
    const stopAbout = revealAbout(gsap, parts);

    // Drawn on scroll, so GSAP does not know these styles when it cleans up.
    const { curtains, edges, photo, title, about, shade } = parts;
    const flowers = curtains.map((curtain) => curtain.parentElement);
    const drawn = [...curtains, ...flowers, ...edges, photo, title, about, shade];
    return () => {
      stopAbout();
      gsap.set(drawn, { clearProps: 'all' });
      delete root.dataset.open;
    };
  });

type Parts = ReturnType<typeof getParts>;

function getParts(root: HTMLElement) {
  const get = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const stage = get('stage');
  const curtains = [...root.querySelectorAll<HTMLElement>('[data-part="curtain"]')];
  const area = root.querySelector<HTMLElement>('[data-photo]')!;

  return {
    root,
    stage,
    curtains,
    photo: get('photo'),
    title: get('title'),
    about: get('about'),
    call: get('call'),
    shade: get('shade'),
    // The photo is cut by the first one; the second tells the header where it is.
    edges: [area.parentElement!.firstElementChild as HTMLElement, area],
  };
}

const getOpenLength = ({ root, stage }: Pick<Parts, 'root' | 'stage'>) =>
  root.offsetHeight - stage.offsetHeight;

/** Page position that brings an element of the open photo to the middle of the screen. */
export function getScrollTo(root: HTMLElement, element: HTMLElement) {
  const parts = getParts(root);
  // Offsets, because they ignore the magnetic pull and the entrance of the link.
  let inStage = element.offsetHeight / 2;
  let box: Element | null = element;
  while (box instanceof HTMLElement && box !== parts.stage) {
    inStage += box.offsetTop;
    box = box.offsetParent;
  }
  const top = root.getBoundingClientRect().top + window.scrollY;
  const isPinned = window.matchMedia(PINNED_QUERY).matches;
  return top + (isPinned ? getOpenLength(parts) : 0) + inStage - window.innerHeight / 2;
}

/**
 * Draws the whole opening from the scroll position alone. A scrubbed timeline is shorter to write,
 * but it could lose its starting values when ScrollTrigger measured the page again.
 */
function openPhoto(gsap: Gsap, scrollTrigger: ScrollTriggerStatic, parts: Parts) {
  const { root, stage, curtains, photo, title, about, shade, edges } = parts;
  const { clamp, interpolate } = gsap.utils;
  const sine = gsap.parseEase('sine.inOut');
  const accelerate = gsap.parseEase('power1.in');
  /** Eased progress of one movement, given the part of the opening it takes. */
  const during = (progress: number, from: number, to: number, ease = sine) =>
    ease(clamp(0, 1, (progress - from) / (to - from)));

  const measure = () => {
    const style = getComputedStyle(root);
    const read = (name: string) => parseFloat(style.getPropertyValue(name));
    const screen = curtains[0]!.parentElement!.offsetHeight;
    const startTop = screen * read('--start-top');
    // Moves the title so that this share of its height shows below the edge of the small photo.
    const showTitle = (visible: number) =>
      startTop - title.offsetTop - title.offsetHeight * TITLE_ZOOM * (1 - visible);

    return {
      screen,
      openLength: getOpenLength(parts),
      fadeLength: title.offsetTop + title.offsetHeight / 2,
      side: read('--start-side'),
      top: startTop,
      bottom: stage.offsetHeight - screen * read('--start-bottom'),
      openBottom: stage.offsetHeight - screen,
      zoom: read('--start-zoom'),
      shift: screen * read('--start-shift'),
      titleHidden: showTitle(0),
      titleShown: showTitle(TITLE_VISIBLE),
      endSide: read('--end-side'),
      flowerPixel: curtains[0]!.querySelector('img')!.offsetWidth / 979,
    };
  };
  let sizes = measure();

  const draw = () => {
    const { screen, openLength, fadeLength, flowerPixel } = sizes;
    const scrolled = -root.getBoundingClientRect().top;
    const lastScreen = openLength + stage.offsetHeight - screen;
    // From 0 to 1: the section scrolls in, the photo opens, the title leaves, the photo leaves.
    const enter = clamp(0, 1, 1 + scrolled / screen);
    const open = clamp(0, 1, scrolled / (openLength * OPEN_SHARE));
    const leave = clamp(0, 1, (scrolled - openLength) / fadeLength);
    const exit = clamp(0, 1, (scrolled - lastScreen) / (screen * EXIT_SCREENS));

    // The flowers already part a little on the way in, then leave to the sides.
    const part = during(open, 0, 0.58, accelerate);
    gsap.set(curtains, {
      x: ((1 - enter) * CURTAIN_START - part * CURTAIN_TRAVEL) * flowerPixel,
      rotation: (1 - enter) * 5 - part * 8,
      transformOrigin: '0% 50%',
    });

    // Once open, the photo scrolls with the page, so its lower edge has to be open as well.
    const bottom = interpolate(sizes.bottom, sizes.openBottom, during(open, 0, 0.8));
    gsap.set(edges, {
      '--edge-side': `${interpolate(sizes.side, 0, during(open, 0, 1))}%`,
      '--edge-top': `${interpolate(sizes.top, 0, during(open, 0.32, 1))}px`,
      '--edge-bottom': `${open < 1 ? bottom : 0}px`,
    });

    const grow = during(open, 0.15, 1);
    gsap.set(photo, { scale: interpolate(sizes.zoom, 1, grow), y: sizes.shift * (1 - grow) });

    // The title comes out from behind the upper edge and goes on together with it,
    // so the edge uncovers it and never cuts it again.
    const shown = interpolate(sizes.titleHidden, sizes.titleShown, clamp(0, 1, enter * 2 - 1));
    gsap.set(title, {
      y: shown * (1 - during(open, 0.32, 1)),
      scale: interpolate(TITLE_ZOOM, 1, during(open, 0, 1)),
      // Gone before it would slide under the header.
      opacity: 1 - leave,
    });

    // Behind the whole photo the page turns to Midnight. Then only the frame gets narrower, slowly
    // at first, while the photo inside keeps its size. The quote is gone before the frame cuts it.
    root.toggleAttribute('data-open', open === 1);
    if (exit) gsap.set(edges[0]!, { '--edge-side': `${sizes.endSide * exit ** 2.6}%` });
    gsap.set(about, { opacity: clamp(0, 1, 1 - (exit - 0.12) * 3) });
    // Without the quote the photo needs no shade there, and on Midnight it would be too dark to
    // see. The one behind the header stays, because the grass below it is bright.
    gsap.set(shade, { opacity: 1 - during(exit, 0.25, 0.65) });
  };

  gsap.set(
    curtains.map((curtain) => curtain.parentElement),
    { visibility: 'visible' },
  );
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

function revealAbout(gsap: Gsap, parts: Parts) {
  const { root, about, call } = parts;
  const timeline = gsap.timeline({ paused: true });

  addWords(gsap, timeline, about.querySelector('p')!, { each: 0.06, duration: 1.3, at: 0 });
  addWords(gsap, timeline, about.querySelector('figcaption')!, {
    each: 0.04,
    duration: 1,
    at: 0.7,
  });
  // Only faded, not hidden, so the keyboard can still reach the link.
  gsap.set(call, { opacity: 0, scale: 0.8 });
  timeline.to(call, { opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' }, 0.8);

  return onArrival(timeline, {
    trigger: about,
    start: 0.85,
    // On upright screens the place of the quote is in view before the photo has opened.
    isReady: () => root.hasAttribute('data-open'),
  });
}
