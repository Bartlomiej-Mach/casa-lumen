import { useEffect, useRef, useState } from 'react';
import arrowDown from '~/assets/icons/arrow-down.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import RollingText from '~/components/ui/RollingText/RollingText';
import { scrollPageTo } from '~/scripts/motion';
import { adaptiveProps } from '~/utils/adaptive';
import { cx } from '~/utils/cx';
import styles from './ScrollProgress.module.scss';

/** Page progress from 00 to 100, decorative. At the end the hint turns into a way back to the top. */
export default function ScrollProgress() {
  const root = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const [isAtEnd, setIsAtEnd] = useState(false);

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
      setIsAtEnd(progress > 0.99);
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
    <div ref={root} className={styles.progress}>
      <div className={styles.track} aria-hidden="true" {...adaptiveProps}>
        <span ref={number} className={cx(styles.number, 'text-label')}>
          00
        </span>
      </div>
      <div className={styles.hint} data-end={isAtEnd} {...adaptiveProps}>
        <div className={styles.down} aria-hidden="true">
          <span className={cx(styles.label, 'text-label-sm')}>Scroll</span>
          <Icon src={arrowDown} width={16} height={54} />
        </div>
        <button
          type="button"
          className={cx(styles.up, 'text-label-sm')}
          onClick={() => void scrollPageTo(0)}
        >
          <Icon src={arrowDown} width={16} height={54} />
          <span className={styles.label}>
            <RollingText>To top</RollingText>
          </span>
        </button>
      </div>
    </div>
  );
}
