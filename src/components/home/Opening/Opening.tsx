import type { ReactNode } from 'react';
import styles from './Opening.module.scss';

interface Props {
  children: ReactNode;
}

/** Holds the hero and the arch: the hero stays pinned until this block ends. */
export default function Opening({ children }: Props) {
  return (
    <div className={styles.opening} data-opening>
      {children}
    </div>
  );
}
