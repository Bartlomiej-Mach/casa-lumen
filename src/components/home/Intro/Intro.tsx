import RisingLogo from '~/components/ui/RisingLogo/RisingLogo';
import { cx } from '~/utils/cx';
import styles from './Intro.module.scss';

/**
 * Short loader of the first visit: the logo draws itself while the hero photo and the fonts load,
 * then its arch becomes a window that grows until the hero fills the screen.
 * Hidden unless Intro.gate.js has set data-loader on <html>. Plain HTML moved by Intro.motion.ts,
 * so it does not have to wait for React.
 */
export default function Intro() {
  return (
    <div className={styles.intro} aria-hidden="true" data-intro-part="root">
      <div className={styles.pane} />
      <div className={styles.rim} data-intro-part="rim" />
      <div className={styles.cover} data-intro-part="cover" />
      <div className={styles.logo} data-intro-part="logo">
        <RisingLogo />
      </div>
      <div className={styles.counter} data-intro-part="counter">
        <span className={cx(styles.number, 'text-label')} data-intro-part="number">
          00
        </span>
      </div>
    </div>
  );
}
