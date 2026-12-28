import type { CSSProperties } from 'react';
import RollingText from '~/components/ui/RollingText/RollingText';
import styles from './SlideNames.module.scss';

interface Props {
  names: string[];
  active: number;
  onSelect: (index: number) => void;
  /** The cursor is on the list: the slides should wait. */
  onHold: (isHeld: boolean) => void;
}

/** List of slides along a line. The mark next to the active one fills up, see useAutoplay. */
export default function SlideNames({ names, active, onSelect, onHold }: Props) {
  return (
    <div
      className={styles.names}
      style={{ '--active': active } as CSSProperties}
      data-slide-names
      onPointerEnter={(event) => onHold(event.pointerType === 'mouse')}
      onPointerLeave={() => onHold(false)}
    >
      <span className={styles.mark}>
        <span className={styles.fill} data-countdown />
      </span>
      <ul>
        {names.map((name, index) => (
          <li key={name}>
            <button
              type="button"
              className={styles.name}
              aria-current={index === active || undefined}
              onClick={() => onSelect(index)}
            >
              <RollingText>{name}</RollingText>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
