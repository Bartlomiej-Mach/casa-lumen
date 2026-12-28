// Runs in <head> before the first paint (see index.astro), so the hero never flashes.
// The intro plays once per visit: sessionStorage is emptied when the tab is closed.
// data-intro on <html>: "load" while the loader covers the page, "open" while the hero is revealed.
(() => {
  const key = 'casa-lumen:intro';
  try {
    const isSeen = sessionStorage.getItem(key);
    sessionStorage.setItem(key, 'seen');
    if (isSeen || location.hash) return;
  } catch {
    // Without storage it would come back on every page view.
    return;
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const root = document.documentElement;
  root.dataset.intro = 'load';
  // If the scripts do not come, nobody stays behind the loader.
  setTimeout(() => {
    if (!('introRunning' in root.dataset)) delete root.dataset.intro;
  }, 6000);
})();
