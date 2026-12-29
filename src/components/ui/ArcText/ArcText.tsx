import styles from './ArcText.module.scss';

interface Props {
  children: string;
}

const OUTER = 1000;
/** Distance from the centre to the baseline. */
const RADIUS = 792;
const FONT_SIZE = 112.8;

/**
 * One line of text along the top half of a circle. Fills its parent, which should be twice as wide
 * as it is high. Decorative: the parent provides the same text for assistive technology.
 * To animate it, turn its <g> and fade the [data-letter] parts.
 */
export default function ArcText({ children }: Props) {
  const id = `arc-${children.toLowerCase().replace(/\W+/g, '-')}`;

  return (
    <svg className={styles.arc} viewBox={`0 0 ${OUTER * 2} ${OUTER}`} aria-hidden="true">
      <defs>
        <path
          id={id}
          d={`M${OUTER - RADIUS} ${OUTER}A${RADIUS} ${RADIUS} 0 0 1 ${OUTER + RADIUS} ${OUTER}`}
        />
      </defs>
      <g>
        <text fontSize={FONT_SIZE}>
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
