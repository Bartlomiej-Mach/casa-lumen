import type { CSSProperties } from 'react';
import IconButton from '~/components/ui/IconButton/IconButton';
import styles from './SliderControls.module.scss';

interface Props {
  /** Index of the slide on screen, from 0. */
  active: number;
  count: number;
  /** What one slide is called, for the names of the arrows. */
  item: string;
  onMove: (direction: 1 | -1) => void;
}

/** Arrows, slide number and a line that fills up from empty for each slide, see useAutoplay. */
export default function SliderControls({ active, count, item, onMove }: Props) {
  return (
    <div className={styles.controls}>
      <IconButton direction="left" label={`Previous ${item}`} onClick={() => onMove(-1)} />
      <span className="text-label" aria-hidden="true">
        {active + 1}
      </span>
      <span className={styles.line}>
        <span
          data-countdown
          className={styles.filled}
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
