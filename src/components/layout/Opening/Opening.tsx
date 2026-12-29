import type { ReactNode } from 'react';
import styles from './Opening.module.scss';

interface Props {
  /** A section to hold in place, for example <Amenities slot="backdrop" />. The hero does it by itself. */
  backdrop?: ReactNode;
  children: ReactNode;
}

/** Holds a section and the RisingArch that comes over it: the section stays pinned until this block ends. */
export default function Opening({ backdrop, children }: Props) {
  return (
    <div className={styles.opening} data-opening>
      {backdrop && <div className={styles.backdrop}>{backdrop}</div>}
      {children}
    </div>
  );
}
