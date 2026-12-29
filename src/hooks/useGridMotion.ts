import { useLayoutEffect, useRef, type RefObject } from 'react';
import { prefersReducedMotion } from '~/scripts/motion';

type Places = Map<string, { left: number; top: number }>;

const EASE = 'cubic-bezier(0.6, 0, 0.2, 1)';

/**
 * Moves the items of a grid to their new places when the list changes. New ones come in through
 * useStaggeredArrival. Items need `data-key`. Call the returned function right before changing the state.
 */
export function useGridMotion(grid: RefObject<HTMLElement | null>) {
  const before = useRef<Places>(null);

  useLayoutEffect(() => {
    if (!before.current || !grid.current) return;
    move(grid.current, before.current);
    before.current = null;
  });

  return () => {
    if (grid.current && !prefersReducedMotion()) before.current = getPlaces(grid.current);
  };
}

const getItems = (grid: HTMLElement) => [...grid.querySelectorAll<HTMLElement>('[data-key]')];

/** Relative to the grid, so scrolling does not matter. */
const getPlaces = (grid: HTMLElement): Places =>
  new Map(
    getItems(grid).map((item) => [
      item.dataset.key!,
      { left: item.offsetLeft, top: item.offsetTop },
    ]),
  );

function move(grid: HTMLElement, before: Places) {
  const { top } = grid.getBoundingClientRect();
  const screen = window.innerHeight;

  getItems(grid).forEach((item) => {
    const from = before.get(item.dataset.key!);
    if (!from) return;

    const { offsetLeft, offsetTop, offsetHeight } = item;
    const isVisible = top + offsetTop < screen && top + offsetTop + offsetHeight > 0;
    const x = from.left - offsetLeft;
    const y = from.top - offsetTop;
    if (!isVisible || (!x && !y)) return;

    // Something that comes from far away would only flash across the screen, so it arrives anew.
    if (Math.abs(y) >= screen) {
      delete item.dataset.arrival;
      return;
    }
    item.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], {
      duration: 700,
      easing: EASE,
    });
  });
}
