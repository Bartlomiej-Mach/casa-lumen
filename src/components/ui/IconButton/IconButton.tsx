import type { ComponentPropsWithoutRef } from 'react';
import chevronRight from '~/assets/icons/chevron-right.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import { cx } from '~/utils/cx';
import styles from './IconButton.module.scss';

interface Props extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  /** Says what the button does; it has no visible text. */
  label: string;
  icon?: string;
  /** Where the icon points and moves on hover. */
  direction?: 'left' | 'right';
}

/** Round button. On hover the icon leaves in its direction and a copy follows, like RollingText. */
export default function IconButton(props: Props) {
  const { label, icon = chevronRight, direction = 'right', className, ...rest } = props;

  return (
    <button
      type="button"
      aria-label={label}
      className={cx(styles.button, className)}
      data-direction={direction}
      {...rest}
    >
      <span className={styles.window}>
        <Icon src={icon} className={styles.icon} />
        <Icon src={icon} className={styles.copy} />
      </span>
    </button>
  );
}
