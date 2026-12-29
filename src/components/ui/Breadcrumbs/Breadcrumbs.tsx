import RollingText from '~/components/ui/RollingText/RollingText';
import { cx } from '~/utils/cx';
import styles from './Breadcrumbs.module.scss';

interface Props {
  /** From the home page to this one; the last one needs no address. */
  items: readonly { label: string; href?: string }[];
  className?: string | undefined;
  /** Fixed over the page: changes colour with what is behind it. */
  adaptive?: boolean;
}

/** Path to the page. On large screens it stands on its side and reads from bottom to top. */
export default function Breadcrumbs({ items, className, adaptive = false }: Props) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cx(styles.breadcrumbs, 'text-label-sm', className)}
      {...(adaptive && { 'data-adaptive': true })}
    >
      <ol role="list">
        {items.map(({ label, href }) => (
          <li key={label}>
            {href ? (
              <a href={href}>
                <RollingText>{label}</RollingText>
              </a>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
