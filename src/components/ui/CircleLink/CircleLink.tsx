import { useRef } from 'react';
import RollingText from '~/components/ui/RollingText/RollingText';
import { useMagnetic } from '~/hooks/useMagnetic';
import { cx } from '~/utils/cx';
import styles from './CircleLink.module.scss';

interface Props {
  href: string;
  children: string;
  className?: string | undefined;
}

/** Large round link with a dot on its ring. On hover it fills from below and the dot goes round once. */
export default function CircleLink({ href, children, className }: Props) {
  const link = useRef<HTMLAnchorElement>(null);
  useMagnetic(link, { radius: 260, strength: 0.15 });

  return (
    <a ref={link} href={href} className={cx(styles.circle, 'text-label', className)}>
      <span className={styles.ring} />
      <span className={styles.orbit} />
      <RollingText isStaggered>{children}</RollingText>
    </a>
  );
}
