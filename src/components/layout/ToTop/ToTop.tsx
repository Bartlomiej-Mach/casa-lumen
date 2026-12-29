import arrowDown from '~/assets/icons/arrow-down.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import RollingText from '~/components/ui/RollingText/RollingText';
import { scrollPageTo } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import styles from './ToTop.module.scss';

interface Props {
  isShown: boolean;
}

/** Way back to the top. It takes the place of the hint or the path on the left at the end of a page. */
export default function ToTop({ isShown }: Props) {
  return (
    <button
      type="button"
      className={cx(styles.button, 'text-label-sm')}
      data-shown={isShown}
      onClick={() => void scrollPageTo(0)}
    >
      <Icon src={arrowDown} width={16} height={54} />
      <span className={styles.label}>
        <RollingText>To top</RollingText>
      </span>
    </button>
  );
}
