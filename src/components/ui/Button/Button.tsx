import type { ComponentPropsWithoutRef } from 'react';
import RollingText from '~/components/ui/RollingText/RollingText';
import { cx } from '~/utils/cx';
import styles from './Button.module.scss';

interface OwnProps {
  variant?: 'primary' | 'outline' | 'text';
}

type Props = OwnProps &
  (({ href: string } & ComponentPropsWithoutRef<'a'>) | ComponentPropsWithoutRef<'button'>);

/** A link when it has href, a button otherwise. */
export default function Button({ variant = 'primary', className, children, ...props }: Props) {
  const classes = cx(
    styles[variant],
    variant === 'text' ? 'text-label-sm' : 'text-label',
    className,
  );

  const label = <RollingText isStaggered={variant !== 'text'}>{children}</RollingText>;

  return 'href' in props ? (
    <a className={classes} {...props}>
      {label}
    </a>
  ) : (
    <button type="button" className={classes} {...props}>
      {label}
    </button>
  );
}
