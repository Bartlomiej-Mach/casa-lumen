import { useEffect, useRef } from 'react';
import arrowDown from '~/assets/icons/arrow-down.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import { adaptiveProps } from '~/utils/adaptive';
import { cx } from '~/utils/cx';
import styles from './ScrollProgress.module.scss';

/** Page progress from 00 to 100. Decorative, so hidden from assistive technology. */
export default function ScrollProgress() {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    let frame = 0;

    // Writes to the DOM directly: a React render on every scroll frame would be wasted work.
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(Math.max(window.scrollY / distance, 0), 1) : 0;

      element.style.setProperty('--progress', String(progress));
      if (number.current) {
        number.current.textContent = String(Math.round(progress * 100)).padStart(2, '0');
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={root} className={styles.progress} aria-hidden="true">
      <div className={styles.track} {...adaptiveProps}>
        <span ref={number} className={cx(styles.number, 'text-label')}>
          00
        </span>
      </div>
      <div className={styles.hint} {...adaptiveProps}>
        <span className={cx(styles.label, 'text-label-sm')}>Scroll</span>
        <Icon src={arrowDown} width={16} height={54} className={styles.arrow} />
      </div>
    </div>
  );
}
