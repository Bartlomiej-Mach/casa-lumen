import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
import RollingText from '~/components/ui/RollingText/RollingText';
import { cx } from '~/utils/cx';
import styles from './MenuToggle.module.scss';

const RAYS = [0, 1, 2, 3, 4, 5, 6, 7];

/** Opens and closes the menu, see SiteMenu.motion.ts. The rays of the sun turn into a cross. */
export default function MenuToggle(props: ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      type="button"
      className={cx(styles.toggle, 'text-label')}
      aria-expanded="false"
      aria-controls="site-menu"
      data-menu-toggle
      {...props}
    >
      <span className={styles.labels}>
        <span className={styles.menu}>
          <RollingText>Menu</RollingText>
        </span>
        <span className={styles.close}>
          <RollingText>Close</RollingText>
        </span>
      </span>
      <span className={styles.sun} aria-hidden="true">
        {RAYS.map((ray) => (
          <span key={ray} className={styles.ray} style={{ '--ray': ray } as CSSProperties} />
        ))}
      </span>
    </button>
  );
}
