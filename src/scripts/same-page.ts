import { scrollPageTo } from '~/scripts/motion';

const getPath = (path: string) => path.replace(/\/$/, '');

/** The link of a plain click when it leads to the page that is already open. */
export function getSamePageLink(event: MouseEvent) {
  // A new tab or window must still open.
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return null;

  const link = (event.target as Element).closest('a');
  const { origin, pathname } = window.location;
  const isSame =
    link?.origin === origin &&
    getPath(link.pathname) === getPath(pathname) &&
    !link.hash &&
    !link.search;
  return isSame ? link : null;
}

/** A link to the page that is already open, such as the logo at home, goes to its top instead of reloading. */
export function initSamePageLinks() {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || !getSamePageLink(event)) return;

    event.preventDefault();
    // Drops the section from the address, or a refresh would jump back to it.
    const { hash, pathname } = window.location;
    if (hash) window.history.replaceState(window.history.state, '', pathname);
    void scrollPageTo(0);
  });
}
