import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '~/utils/cx';
import styles from './Section.module.scss';

type Props = ComponentPropsWithoutRef<'section'>;

/** Page margins, vertical space and an even gap between the children. */
export default function Section({ className, ...rest }: Props) {
  return <section className={cx(styles.section, 'container', className)} {...rest} />;
}
