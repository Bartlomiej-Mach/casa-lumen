import { scrollPageTo } from '~/scripts/motion';

/** On the home page a link to it, such as the logo, goes back to the top instead of reloading. */
export function initHomeLink() {
  if (window.location.pathname !== '/') return;

  document.addEventListener('click', (event) => {
    // A new tab or window must still open.
    const isPlain = !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey);
    const link = (event.target as Element).closest('a[href="/"]');
    if (!link || !isPlain || event.defaultPrevented) return;

    event.preventDefault();
    // Drops the section from the address, or a refresh would jump back to it.
    if (window.location.hash) window.history.replaceState(window.history.state, '', '/');
    void scrollPageTo(0);
  });
}
