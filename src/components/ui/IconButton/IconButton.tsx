import type { ComponentPropsWithoutRef } from 'react';
import chevronRight from '~/assets/icons/chevron-right.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import styles from './IconButton.module.scss';

interface Props extends Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'className'> {
  /** Says what the button does; it has no visible text. */
  label: string;
  /** Where the arrow points and moves on hover. */
  direction?: 'left' | 'right';
}

/** Round button. On hover the icon leaves in its direction and a copy follows, like RollingText. */
export default function IconButton(props: Props) {
  const { label, direction = 'right', ...rest } = props;

  return (
    <button
      type="button"
      aria-label={label}
      className={styles.button}
      data-direction={direction}
      {...rest}
    >
      <span className={styles.window}>
        <Icon src={chevronRight} className={styles.icon} />
        <Icon src={chevronRight} className={styles.copy} />
      </span>
    </button>
  );
}
