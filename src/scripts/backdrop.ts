let schedule = () => {};

/**
 * Keeps fixed elements readable: each [data-adaptive] element gets data-on-photo (light text)
 * while its centre is over a [data-photo] section, and loses it over the page colour.
 * Over a section with its own data-theme it takes that theme, whatever the page is set to.
 * A [data-cover] element, such as the arch, hides the photo underneath. The arch of the menu,
 * [data-menu-arch], lies over all of this and is always dark.
 */
export function initBackdrop() {
  const elements = document.querySelectorAll<HTMLElement>('[data-adaptive]');
  if (!elements.length) return;

  let frame = 0;

  const update = () => {
    frame = 0;
    const photos = getBoxes('[data-photo]');
    const covers = getBoxes('[data-cover]');
    const menu = getBoxes('[data-menu-arch]')[0];
    const themed = [...document.querySelectorAll<HTMLElement>('main [data-theme]')].map(
      (section) => ({
        theme: section.dataset.theme!,
        box: section.getBoundingClientRect(),
      }),
    );

    // Read everything first, then write, so the browser lays the page out only once.
    const states = [...elements].map((element) => {
      const box = element.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      if (menu && isInsideArch(menu, x, y)) return { isOnPhoto: true, theme: 'day' };
      return {
        isOnPhoto:
          photos.some((p) => isInside(p, x, y)) && !covers.some((c) => isInsideArch(c, x, y)),
        theme: themed.find(({ box }) => isInside(box, x, y))?.theme,
      };
    });
    elements.forEach((element, index) => {
      const { isOnPhoto, theme } = states[index]!;
      element.toggleAttribute('data-on-photo', isOnPhoto);
      if (theme) element.dataset.theme = theme;
      else delete element.dataset.theme;
    });
  };
  schedule = () => {
    frame ||= requestAnimationFrame(update);
  };

  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}

/** Keeps the colours right while something other than the page moves, for `time` ms. */
export function followBackdrop(time: number) {
  const end = performance.now() + time;
  const step = () => {
    schedule();
    if (performance.now() < end) requestAnimationFrame(step);
  };
  step();
}

const getBoxes = (selector: string) =>
  [...document.querySelectorAll<HTMLElement>(selector)]
    .filter((element) => getComputedStyle(element).visibility !== 'hidden')
    .map((element) => element.getBoundingClientRect());

const isInside = (box: DOMRect, x: number, y: number) =>
  x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;

/** A box whose top is a half circle. */
function isInsideArch(box: DOMRect, x: number, y: number) {
  if (!isInside(box, x, y)) return false;
  const radius = box.width / 2;
  const above = box.top + radius - y;
  return above <= 0 || Math.hypot(x - box.left - radius, above) <= radius;
}
