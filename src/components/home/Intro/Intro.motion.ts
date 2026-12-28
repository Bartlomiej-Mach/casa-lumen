/** Long enough for the logo to draw itself, even when everything comes from the cache. */
const MIN_TIME = 1500;
/** Slow connections see the hero after this time, loaded or not. */
const MAX_TIME = 3500;
const OPEN_TIME = 1500;
/** Without the loader the hero waits for its font no longer than this. */
const FONT_TIME = 600;
/** The last texts of the hero are in place, see the after-intro mixin. */
const END_TIME = 2600;

/** The arch of the logo in units of its 120 x 120 drawing. */
const ARCH = { centre: 60, radius: 36, line: 5, bottom: 110.5 };

type Parts = Record<'root' | 'cover' | 'rim' | 'logo' | 'counter' | 'number', HTMLElement>;

const page = document.documentElement;

/** Brings the hero in on every visit, on the first one from behind the loader. */
export function playIntro() {
  // The Back button can bring the page back as it was left, without running Intro.gate.js.
  window.addEventListener('pageshow', (event) => {
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!event.persisted || isStill || window.scrollY > window.innerHeight) return;
    page.dataset.intro = 'load';
    void nextFrame().then(openHero);
  });

  if (page.dataset.intro !== 'load') return;
  // Tells the fallback of Intro.gate.js that the scripts are here.
  page.dataset.introRunning = '';

  if ('loader' in page.dataset) playLoader();
  // The title must not come in with a substitute font.
  else
    void Promise.race([document.fonts.ready, wait(FONT_TIME)])
      .then(nextFrame)
      .then(openHero);
}

const wait = (time: number) => new Promise<void>((resolve) => window.setTimeout(resolve, time));

/**
 * Waits until the page has really been drawn. Coming from another page the browser first fades that
 * one out, and the texts would arrive unseen behind it.
 */
const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

let endTimer = 0;

/** Lets the parts with the after-intro mixin come in. */
function openHero() {
  // Makes the browser take note of the hidden state, or there would be nothing to move from.
  void document.body.offsetHeight;
  page.dataset.intro = 'open';

  window.clearTimeout(endTimer);
  endTimer = window.setTimeout(() => {
    delete page.dataset.intro;
    delete page.dataset.introRunning;
    delete page.dataset.loader;
    delete page.dataset.arriving;
  }, END_TIME);
}

/** Counts while the first screen loads, then opens the arch. */
function playLoader() {
  const parts = getParts();

  const controller = new AbortController();
  const { signal } = controller;
  const start = performance.now();
  let loaded = 0;
  let shown = 0;

  const assets = getAssets();
  assets.forEach((asset) => void asset.finally(() => (loaded += 1 / assets.length)));

  // The page must not move behind the loader. Any sign of impatience cuts the wait short.
  let isHurried = false;
  const hold = (event: Event) => {
    event.preventDefault();
    // Lenis listens to the same events.
    event.stopImmediatePropagation();
    isHurried = true;
  };
  const hurry = () => (isHurried = true);
  const options = { signal, capture: true, passive: false };
  window.addEventListener('wheel', hold, options);
  window.addEventListener('touchmove', hold, options);
  window.addEventListener('keydown', hurry, options);
  window.addEventListener('pointerdown', hurry, options);

  const count = () => {
    const time = performance.now() - start;
    const isDone = isHurried || time > MAX_TIME || (time > MIN_TIME && loaded > 0.99);
    // Runs ahead of the files only a little: it slows down before the end until they are here.
    const limit = isDone ? 1 : 0.25 + 0.7 * loaded;
    const goal = Math.min(isDone ? 1 : time / MIN_TIME, limit);
    shown += (goal - shown) * (isDone ? 0.3 : 0.12);
    if (goal === 1 && shown > 0.995) shown = 1;

    parts.counter.style.setProperty('--progress', String(shown));
    parts.number.textContent = String(Math.round(shown * 100)).padStart(2, '0');

    if (shown < 1) requestAnimationFrame(count);
    else open();
  };

  const open = () => {
    controller.abort();
    openWindow(parts);
    openHero();
  };

  requestAnimationFrame(count);
}

function getParts() {
  const elements = document.querySelectorAll<HTMLElement>('[data-intro-part]');
  return Object.fromEntries([...elements].map((el) => [el.dataset.introPart, el])) as Parts;
}

/** Only the first screen: everything below keeps loading while the visitor scrolls. */
function getAssets(): Promise<unknown>[] {
  const photo = document.querySelector<HTMLImageElement>('[data-hero-photo] img');
  return [document.fonts.ready, photo?.decode() ?? Promise.resolve()].map((asset) =>
    asset.catch(() => {}),
  );
}

/** Cuts the arch of the logo out of both layers and lets the hole grow past the screen. */
function openWindow({ root, cover, rim, logo }: Parts) {
  const { width, height } = root.getBoundingClientRect();
  const box = logo.getBoundingClientRect();
  const unit = box.width / 120;
  const line = ARCH.line * unit;

  const small: Arch = {
    x: box.left + ARCH.centre * unit,
    y: box.top + ARCH.centre * unit,
    radius: (ARCH.radius + ARCH.line / 2) * unit,
    bottom: box.top + ARCH.bottom * unit,
  };
  // The smallest circle around the centre of the screen that also covers its corners.
  const large: Arch = {
    x: width / 2,
    y: height / 2,
    radius: Math.hypot(width, height) * 0.51 + line * 2,
    bottom: height * 1.2,
  };

  // Drawn frame by frame on purpose. As a CSS or Web Animation, Chromium hands clip-path over to the
  // graphics card, which did not blend the path: the window stayed small and then vanished at once.
  const draw = (progress: number) => {
    const blend = (key: keyof Arch) => small[key] + (large[key] - small[key]) * progress;
    const arch = { x: blend('x'), y: blend('y'), radius: blend('radius'), bottom: blend('bottom') };
    const inner = { ...arch, radius: arch.radius - line * (1 + progress) };

    cover.style.clipPath = getHole(width, height, arch);
    rim.style.clipPath = getHole(width, height, inner);
  };

  const start = performance.now();
  const step = () => {
    const time = Math.min((performance.now() - start) / OPEN_TIME, 1);
    draw(ease(time));
    if (time < 1) requestAnimationFrame(step);
  };
  step();
}

/** Slow start, fast middle, long soft end. */
const ease = (time: number) => (time < 0.5 ? 8 * time ** 4 : 1 - (-2 * time + 2) ** 4 / 2);

interface Arch {
  x: number;
  y: number;
  radius: number;
  bottom: number;
}

/** The whole screen without an arch. */
function getHole(width: number, height: number, { x, y, radius, bottom }: Arch) {
  const screen = `M-9 -9H${width + 9}V${height + 9}H-9Z`;
  const left = x - radius;
  const right = x + radius;
  return `path(evenodd, "${screen}M${left} ${bottom}V${y}A${radius} ${radius} 0 0 1 ${right} ${y}V${bottom}Z")`;
}
