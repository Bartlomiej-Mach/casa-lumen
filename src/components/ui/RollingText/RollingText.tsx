import type { CSSProperties, ReactNode } from 'react';
import { cx } from '~/utils/cx';
import styles from './RollingText.module.scss';

interface Props {
  children: ReactNode;
  /** The letters move one after another, from the left. Works for plain text only. */
  isStaggered?: boolean;
}

/**
 * Label for a link or a button: on hover the text leaves upwards and its copy comes in from below.
 * Reacts to the closest <a> or <button>.
 */
export default function RollingText({ children, isStaggered = false }: Props) {
  if (isStaggered && typeof children === 'string') {
    const letters = [...children].map((letter, index) => (
      <span key={index} className={styles.letter} style={{ '--index': index } as CSSProperties}>
        {letter}
      </span>
    ));

    return (
      <span className={cx(styles.window, styles.isStaggered)}>
        <span className="visually-hidden">{children}</span>
        <span className={styles.text} aria-hidden="true">
          {letters}
        </span>
        <span className={styles.copy} aria-hidden="true">
          {letters}
        </span>
      </span>
    );
  }

  return (
    <span className={styles.window}>
      <span className={styles.text}>{children}</span>
      <span className={styles.copy} aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
