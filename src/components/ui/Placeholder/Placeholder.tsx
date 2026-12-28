import { cx } from '~/utils/cx';
import styles from './Placeholder.module.scss';

interface Props {
  label: string;
  width: number;
  height: number;
}

const getDivisor = (a: number, b: number): number => (b ? getDivisor(b, a % b) : a);

/** Labelled stand-in for a photo that does not exist yet. */
export default function Placeholder({ label, width, height }: Props) {
  const divisor = getDivisor(width, height);

  return (
    <div
      className={cx(styles.placeholder, 'text-label')}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {label}, {width / divisor}:{height / divisor}
    </div>
  );
}
