import { useState } from 'react';
import { cx } from '~/utils/cx';
import styles from './RollingValue.module.scss';

interface Props {
  value: string | number;
}

/** Text that rolls when it changes: the old value leaves upwards, the new one comes in from below. */
export default function RollingValue({ value }: Props) {
  const [shown, setShown] = useState<{ value: Props['value']; previous?: Props['value'] }>({
    value,
  });
  if (shown.value !== value) setShown({ value, previous: shown.value });

  const { previous } = shown;

  return (
    <span className={styles.window}>
      {previous !== undefined && (
        <span key={`${previous}-${shown.value}`} className={styles.old} aria-hidden="true">
          {previous}
        </span>
      )}
      <span key={shown.value} className={cx(styles.value, previous !== undefined && styles.new)}>
        {shown.value}
      </span>
    </span>
  );
}
