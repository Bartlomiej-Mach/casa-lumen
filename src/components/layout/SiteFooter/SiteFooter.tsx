import { site } from '~/config/site';
import { cx } from '~/utils/cx';
import styles from './SiteFooter.module.scss';

/** Always on Midnight. Marked as a photo, so that fixed elements over it turn light. */
export default function SiteFooter() {
  return (
    <footer className={cx(styles.footer, 'text-label-sm')} data-photo data-on-photo>
      <p>
        <strong className="text-label">{site.name}</strong>
        <span>
          © {new Date().getFullYear()} {site.conceptNote}
        </span>
      </p>
      <p>
        <span>Designed and built by</span>
        <strong className="text-label">{site.author}</strong>
      </p>
    </footer>
  );
}
