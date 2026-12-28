// Runs in <head> before the first paint (see index.astro), so nothing flashes.
// data-intro on <html>: "load" while the hero waits, "open" while its texts come in. Every visit.
// data-loader: the loader with the logo covers the page before that. Once per tab, because
// sessionStorage is emptied when the tab is closed.
// data-arriving: another page is still fading out in front, so the hero waits a little longer.
(() => {
  // Also runs when the Back button brings this page back as it was left.
  addEventListener('pagereveal', (event) => {
    if (event.viewTransition) document.documentElement.dataset.arriving = '';
  });

  const key = 'casa-lumen:intro';
  let hasLoader = false;
  try {
    hasLoader = !sessionStorage.getItem(key);
    sessionStorage.setItem(key, 'seen');
  } catch {
    // Without storage the loader would come back on every page view, so it never plays.
  }
  // A link to a section further down does not start at the hero.
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;
  root.dataset.intro = 'load';
  if (hasLoader) root.dataset.loader = '';
  // If the scripts do not come, nothing stays hidden.
  setTimeout(
    () => {
      if (!('introRunning' in root.dataset)) delete root.dataset.intro;
    },
    hasLoader ? 6000 : 3000,
  );
})();
