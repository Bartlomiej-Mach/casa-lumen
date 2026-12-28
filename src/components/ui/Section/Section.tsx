import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '~/utils/cx';
import styles from './Section.module.scss';

interface Props extends ComponentPropsWithoutRef<'section'> {
  as?: 'section' | 'article' | 'div';
}

/** Page margins, vertical space and an even gap between the children. */
export default function Section({ as: Tag = 'section', className, ...rest }: Props) {
  return <Tag className={cx(styles.section, 'container', className)} {...rest} />;
}
