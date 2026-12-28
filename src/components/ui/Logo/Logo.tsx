import logoDay from '~/assets/logo/logo-day.svg?no-inline';
import logoNight from '~/assets/logo/logo-night.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import styles from './Logo.module.scss';

/** Day and night marks on top of each other; the theme decides which one shows. Size: --logo-size. */
export default function Logo() {
  return (
    <span className={styles.logo}>
      <Icon src={logoDay} className={styles.day} />
      <Icon src={logoNight} className={styles.night} />
    </span>
  );
}
