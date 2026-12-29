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
  /** Fixed over the page content instead of sitting above it. Says what is under it at the start. */
  overlay?: 'photo' | 'page' | undefined;
}

export default function SiteHeader({ path, menuPhoto, overlay }: Props) {
  // Each element adapts on its own, because an arch reaches them at different moments.
  // Without a photo underneath they only react to the menu.
  const adaptive = overlay === 'photo' ? adaptiveProps : { 'data-adaptive': true };

  // On the pages with the apartments a link to them would lead nowhere new.
  const action = path.startsWith('/apartments')
    ? { label: 'Book a call', href: '/contact' }
    : { label: 'View apartments', href: '/apartments' };

  return (
    <header className={cx(styles.header, overlay && styles.overlay, 'container')} data-site-header>
      <a href="/" aria-label={`${site.name}, home`} {...adaptive}>
        <Logo />
      </a>
      <div className={styles.actions}>
        <Button href={action.href} className={styles.link} {...adaptive}>
          {action.label}
        </Button>
        <MenuToggle {...adaptive} />
      </div>
      <SiteMenu path={path} photo={menuPhoto} />
    </header>
  );
}
