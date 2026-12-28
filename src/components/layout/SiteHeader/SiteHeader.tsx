import Button from '~/components/ui/Button/Button';
import Logo from '~/components/ui/Logo/Logo';
import NavList from '~/components/ui/NavList/NavList';
import { navigation, site } from '~/config/site';
import { adaptiveProps } from '~/utils/adaptive';
import { cx } from '~/utils/cx';
import styles from './SiteHeader.module.scss';

interface Props {
  /** Fixed over the page content instead of sitting above it. */
  overlay?: boolean;
}

export default function SiteHeader({ overlay = false }: Props) {
  // Each element adapts on its own, because the arch reaches them at different moments.
  const adaptive = overlay ? adaptiveProps : {};

  return (
    <header className={cx(styles.header, overlay && styles.overlay, 'container')}>
      <a href="/" aria-label={`${site.name}, home`} {...adaptive}>
        <Logo />
      </a>
      <nav className={styles.nav} aria-label="Main">
        {/* Phones reach these links from the footer until the mobile menu is designed. */}
        <div className={styles.links}>
          <NavList items={navigation} adaptive={overlay} />
        </div>
        <Button href="/apartments" {...adaptive}>
          View apartments
        </Button>
      </nav>
    </header>
  );
}
