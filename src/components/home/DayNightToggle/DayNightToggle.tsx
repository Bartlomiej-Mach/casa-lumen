import { cx } from '~/utils/cx';
import styles from './DayNightToggle.module.scss';

interface Props {
  isNight: boolean;
  onToggle: () => void;
}

/** Two labels and a line that is brightest next to the active one. */
export default function DayNightToggle({ isNight, onToggle }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isNight}
      aria-label="By night"
      className={styles.toggle}
      onClick={onToggle}
    >
      <span className={cx(styles.label, !isNight && styles.active)} aria-hidden="true">
        By day
      </span>
      <span className={styles.line} />
      <span className={cx(styles.label, isNight && styles.active)} aria-hidden="true">
        By night
      </span>
    </button>
  );
}
