import { useEffect, type RefObject } from 'react';

interface Options {
  /** Distance in px at which the element starts to react. */
  radius?: number;
  /** Share of the distance to the cursor that the element covers, from 0 to 1. */
  strength?: number;
  /** Share of the remaining way covered in each frame, from 0 to 1. Lower is slower. */
  speed?: number;
  /** Extra media query; the element stays in place while it does not match. */
  media?: string;
}

/**
 * Pulls an element a few pixels towards a nearby cursor and lets it drift back.
 * Mouse and trackpad only; does nothing with reduced motion. Uses the CSS `translate` property.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  { radius = 160, strength = 0.2, speed = 0.12, media = 'all' }: Options = {},
) {
  useEffect(() => {
    const element = ref.current;
    const canMove = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches;
    if (!element || !canMove) return;

    const allowed = window.matchMedia(media);
    let frame = 0;
    let cursor: { x: number; y: number } | null = null;
    let x = 0;
    let y = 0;

    const update = () => {
      frame = 0;
      let targetX = 0;
      let targetY = 0;

      if (cursor) {
        const box = element.getBoundingClientRect();
        // Measured from the resting place, without the current offset.
        const dx = cursor.x - (box.left + box.width / 2 - x);
        const dy = cursor.y - (box.top + box.height / 2 - y);
        const pull = strength * Math.max(0, 1 - Math.hypot(dx, dy) / radius);
        targetX = dx * pull;
        targetY = dy * pull;
      }

      x += (targetX - x) * speed;
      y += (targetY - y) * speed;

      const isSettled = Math.hypot(targetX - x, targetY - y) < 0.05;
      if (isSettled) {
        x = targetX;
        y = targetY;
      }
      element.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      if (!isSettled) schedule();
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onMove = (event: PointerEvent) => {
      cursor = allowed.matches ? { x: event.clientX, y: event.clientY } : null;
      schedule();
    };
    const onLeave = () => {
      cursor = null;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, radius, strength, speed, media]);
}
