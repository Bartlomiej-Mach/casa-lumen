import NavList from '~/components/ui/NavList/NavList';
import { navigation, site } from '~/config/site';
import { cx } from '~/utils/cx';
import styles from './SiteFooter.module.scss';

export default function SiteFooter() {
  return (
    <footer className={cx(styles.footer, 'container')}>
      <nav aria-label="Footer">
        <NavList items={navigation} />
      </nav>
      <p>{site.conceptNote}</p>
    </footer>
  );
}
