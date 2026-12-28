import MenuToggle from '~/components/layout/MenuToggle/MenuToggle';
import SiteMenu from '~/components/layout/SiteMenu/SiteMenu';
import Button from '~/components/ui/Button/Button';
import Logo from '~/components/ui/Logo/Logo';
import { site } from '~/config/site';
import { adaptiveProps } from '~/utils/adaptive';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import styles from './SiteHeader.module.scss';

interface Props {
  /** Address of the page, to mark it in the menu. */
  path: string;
  menuPhoto: ImageSource;
  /** Fixed over the page content instead of sitting above it. */
  overlay?: boolean;
}

export default function SiteHeader({ path, menuPhoto, overlay = false }: Props) {
  // Each element adapts on its own, because an arch reaches them at different moments.
  // Without a photo underneath they only react to the menu.
  const adaptive = overlay ? adaptiveProps : { 'data-adaptive': true };

  return (
    <header className={cx(styles.header, overlay && styles.overlay, 'container')} data-site-header>
      <a href="/" aria-label={`${site.name}, home`} {...adaptive}>
        <Logo />
      </a>
      <div className={styles.actions}>
        <Button href="/apartments" className={styles.link} {...adaptive}>
          View apartments
        </Button>
        <MenuToggle {...adaptive} />
      </div>
      <SiteMenu path={path} photo={menuPhoto} />
    </header>
  );
}
