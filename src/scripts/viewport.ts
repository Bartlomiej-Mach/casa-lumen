/**
 * Keeps the page still on phones while the browser toolbar hides and comes back.
 * `svh` and `lvh` should not react to the toolbar, but in some mobile browsers and in the ones
 * built into apps they do. So touch screens measure them once and again only when the width
 * changes, which means the phone was turned. Styles read them through svh() and lvh().
 */
export function initViewport() {
  if (!window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let width = 0;
  const update = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;

    const small = measure('100svh');
    const large = measure('100lvh');
    const root = document.documentElement.style;
    root.setProperty('--svh', `${small / 100}px`);
    root.setProperty('--lvh', `${(large > small ? large : getTallest(small)) / 100}px`);
  };

  update();
  window.addEventListener('resize', update);
}

function measure(height: string) {
  const probe = document.createElement('div');
  probe.style.cssText = `position: fixed; visibility: hidden; height: ${height}`;
  document.body.append(probe);
  const pixels = probe.getBoundingClientRect().height;
  probe.remove();
  return pixels;
}

/** Both units are equal: either there is no toolbar, or the browser does not count it. */
function getTallest(height: number) {
  const { width, height: length } = window.screen;
  const isUpright = window.innerHeight > window.innerWidth;
  const screenHeight = isUpright ? Math.max(width, length) : Math.min(width, length);
  // A much taller screen means a split view, not a hidden toolbar.
  return screenHeight > height && screenHeight < height * 1.3 ? screenHeight : height;
}
