import type { CSSProperties, ReactNode } from 'react';
import { cx } from '~/utils/cx';
import styles from './RouteMap.module.scss';
import { getPath, type Point } from './RouteMap.path';

export interface Place {
  name: string;
  /** Travel time. The home itself has none. */
  time?: string;
  /** Place on the line, in units of `width` and `height`. */
  point: Point;
}

interface Props {
  places: readonly Place[];
  /** Where the line begins and ends, beyond the first and the last place. */
  start: Point;
  end: Point;
  width: number;
  height: number;
  /** Drawn above the place without a travel time. */
  mark: ReactNode;
  className?: string | undefined;
}

/**
 * Places on a wavy line. Wide screens read it from left to right; on narrow ones the same line
 * runs down the page. Both are drawn from the same points, so the dots always sit on the line.
 */
export default function RouteMap(props: Props) {
  const { places, start, end, width, height, mark, className } = props;
  const path = getPath([start, ...places.map(({ point }) => point), end]);

  return (
    <div
      className={cx(styles.map, className)}
      style={{ '--ratio': width / height } as CSSProperties}
      data-route
    >
      <svg
        className={styles.across}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
      <svg
        className={styles.down}
        viewBox={`0 0 ${height} ${width}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* The same line with x and y swapped. */}
        <path d={path} transform="matrix(0 1 1 0 0 0)" />
      </svg>

      <ul role="list">
        {places.map(({ name, time, point: [x, y] }) => (
          <li
            key={name}
            className={cx(styles.place, !time && styles.home)}
            style={{ '--along': x / width, '--across': y / height } as CSSProperties}
          >
            <span className={styles.dot} data-route-dot />
            <span className={styles.label} data-route-label>
              {time ? (
                <>
                  <span className="text-label">{name}</span>
                  <span>{time}</span>
                </>
              ) : (
                <>
                  <span className="visually-hidden">{name}</span>
                  {mark}
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
