import type { Ref } from 'react';
import styles from './ArcText.module.scss';

interface Props {
  children: string;
  /** Distance from the centre to the baseline, as a share of the outer radius. */
  radius?: number;
  /** Font size as a share of the outer radius. */
  size?: number;
  /** The rotating part; its letters carry data-letter, both ready to be animated. */
  ref?: Ref<SVGGElement>;
}

const OUTER = 1000;

/**
 * One line of text along the top half of a circle. Fills its parent, which should be twice as wide
 * as it is high. Decorative: the parent provides the same text for assistive technology.
 */
export default function ArcText({ children, radius = 0.792, size = 0.1128, ref }: Props) {
  const r = OUTER * radius;
  const id = `arc-${children.toLowerCase().replace(/\W+/g, '-')}`;

  return (
    <svg className={styles.arc} viewBox={`0 0 ${OUTER * 2} ${OUTER}`} aria-hidden="true">
      <defs>
        <path id={id} d={`M${OUTER - r} ${OUTER}A${r} ${r} 0 0 1 ${OUTER + r} ${OUTER}`} />
      </defs>
      <g ref={ref}>
        <text fontSize={OUTER * size}>
          <textPath href={`#${id}`} startOffset="50%">
            {[...children].map((letter, index) => (
              <tspan key={index} data-letter>
                {letter}
              </tspan>
            ))}
          </textPath>
        </text>
      </g>
    </svg>
  );
}
