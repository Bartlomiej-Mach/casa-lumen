import RollingText from '~/components/ui/RollingText/RollingText';
import { adaptiveProps } from '~/utils/adaptive';
import { cx } from '~/utils/cx';
import styles from './NavList.module.scss';

interface Props {
  items: readonly { label: string; href: string }[];
  className?: string | undefined;
  /** Fixed over the page: every link changes colour with what is behind it. */
  adaptive?: boolean;
}

export default function NavList({ items, className, adaptive = false }: Props) {
  return (
    <ul className={cx(styles.list, 'text-label', className)} role="list">
      {items.map(({ label, href }) => (
        <li key={href}>
          <a href={href} {...(adaptive && adaptiveProps)}>
            <RollingText>{label}</RollingText>
          </a>
        </li>
      ))}
    </ul>
  );
}
