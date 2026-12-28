import type { CSSProperties, RefObject } from 'react';
import IconButton from '~/components/ui/IconButton/IconButton';
import { cx } from '~/utils/cx';
import styles from './SliderControls.module.scss';

interface Props {
  /** Index of the slide on screen, from 0. */
  active: number;
  count: number;
  /** What one slide is called, for the names of the arrows. */
  item: string;
  onMove: (direction: 1 | -1) => void;
  /** The line starts empty for each slide, see useAutoplay. */
  isCountdown?: boolean;
  /** The filled part of the line. */
  line?: RefObject<HTMLSpanElement | null>;
  ref?: RefObject<HTMLDivElement | null>;
  className?: string | undefined;
}

/** Arrows, slide number and a line that fills up. */
export default function SliderControls(props: Props) {
  const { active, count, item, onMove, isCountdown = false, line, ref, className } = props;

  return (
    <div ref={ref} className={cx(styles.controls, className)}>
      <IconButton direction="left" label={`Previous ${item}`} onClick={() => onMove(-1)} />
      <span className="text-label" aria-hidden="true">
        {active + 1}
      </span>
      <span className={styles.line}>
        <span
          ref={line}
          className={cx(styles.filled, isCountdown && styles.countdown)}
          style={{ '--filled': (active + 1) / count } as CSSProperties}
        />
      </span>
      <span className="text-label" aria-hidden="true">
        {count}
      </span>
      <IconButton label={`Next ${item}`} onClick={() => onMove(1)} />
    </div>
  );
}
