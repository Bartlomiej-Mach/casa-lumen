import { followBackdrop } from '~/scripts/backdrop';
import { pauseSmoothScroll } from '~/scripts/motion';
import { getSamePageLink } from '~/scripts/same-page';

/** Longer than the arch needs in either direction. */
const ARCH_TIME = 1300;
const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'];

/** Switches the menu; how it moves is in SiteMenu.module.scss. */
export function initMenu() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const toggle = header?.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = header?.querySelector<HTMLElement>('#site-menu');
  if (!header || !toggle || !panel) return;

  const content = panel.querySelector<HTMLElement>('[data-menu-content]')!;
  const behind = document.querySelectorAll<HTMLElement>('body > :is(a, main, footer)');
  let listeners: AbortController | undefined;

  // Until someone reaches for the menu its photo is not downloaded.
  const prepare = () => (panel.hidden = false);

  const setOpen = (isOpen: boolean) => {
    if (isOpen === Boolean(listeners)) return;
    prepare();
    // Makes the browser take note of the closed state, or there would be nothing to move from.
    void panel.offsetHeight;

    if (isOpen) header.dataset.menu = 'open';
    else delete header.dataset.menu;
    toggle.setAttribute('aria-expanded', String(isOpen));
    behind.forEach((element) => (element.inert = isOpen));
    void pauseSmoothScroll(isOpen);
    followBackdrop(ARCH_TIME);

    listeners?.abort();
    listeners = isOpen ? new AbortController() : undefined;
    if (listeners) holdPage(listeners.signal);
  };

  // The page stands still by refusing the events. Hiding its overflow would take the scrollbar away
  // and shift everything to the side.
  const holdPage = (signal: AbortSignal) => {
    const hold = (event: Event) => {
      // Lenis listens to the same events.
      event.stopImmediatePropagation();
      const isMenuScrolling =
        content.contains(event.target as Node) && content.scrollHeight > content.clientHeight;
      if (!isMenuScrolling && event.cancelable) event.preventDefault();
    };
    const options = { signal, capture: true, passive: false };
    window.addEventListener('wheel', hold, options);
    window.addEventListener('touchmove', hold, options);
    window.addEventListener(
      'keydown',
      (event) => {
        const isOnControl = (event.target as Element).matches('button');
        if (SCROLL_KEYS.includes(event.key) || (event.key === ' ' && !isOnControl))
          event.preventDefault();
        if (event.key !== 'Escape') return;
        setOpen(false);
        toggle.focus();
      },
      { signal },
    );
  };

  toggle.addEventListener('pointerenter', prepare);
  toggle.addEventListener('focus', prepare);
  toggle.addEventListener('click', () => setOpen(!listeners));

  // Another page takes the open menu away with its transition; on this one it has to close.
  header.addEventListener('click', (event) => {
    if (getSamePageLink(event)) setOpen(false);
  });

  // The Back button can bring the page back as it was left, with the menu open.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !listeners) return;
    setOpen(false);
    panel.hidden = true;
  });
}
