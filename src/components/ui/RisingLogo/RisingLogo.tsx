import styles from './RisingLogo.module.scss';

/**
 * The day logo drawing itself: the arch first, then the sun rises inside it over the water.
 * Drawn here, because parts of an <Icon> cannot be animated. Same shapes as logo-day.svg.
 */
export default function RisingLogo() {
  return (
    <svg className={styles.logo} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <clipPath id="rising-logo-sky">
          <path d="M24 74V60A36 36 0 0 1 96 60V74Z" />
        </clipPath>
      </defs>
      <path className={styles.arch} d="M24 108V60A36 36 0 0 1 96 60V108" pathLength="1" />
      <g className={styles.inside}>
        <g clipPath="url(#rising-logo-sky)">
          <g className={styles.sun}>
            <circle cx="60" cy="60" r="11" />
            <path
              className={styles.rays}
              d="M77 60H85M74.72 51.5L81.65 47.5M68.5 45.28L72.5 38.35M60 43V35M51.5 45.28L47.5 38.35M45.28 51.5L38.35 47.5M43 60H35"
            />
          </g>
        </g>
        <path className={styles.wave} d="M50 84H70" />
        <path className={styles.wave} d="M44 95H76" />
        <path className={styles.wave} d="M38 106H82" />
      </g>
    </svg>
  );
}
