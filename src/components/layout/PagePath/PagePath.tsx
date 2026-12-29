import type { ComponentProps } from 'react';
import ToTop from '~/components/layout/ToTop/ToTop';
import Breadcrumbs from '~/components/ui/Breadcrumbs/Breadcrumbs';
import { usePageEnd } from '~/hooks/usePageEnd';
import styles from './PagePath.module.scss';

type Props = Pick<ComponentProps<typeof Breadcrumbs>, 'items'>;

/**
 * Path to the page. On large screens it stays under the logo, like the progress bar of the home
 * page, and turns into a way back to the top at the end.
 */
export default function PagePath({ items }: Props) {
  const isAtEnd = usePageEnd();

  // Without adaptiveProps, because it starts on the plain page and not on a photo.
  return (
    <div className={styles.path} data-end={isAtEnd} data-adaptive>
      <Breadcrumbs items={items} className={styles.breadcrumbs} />
      <div className={styles.toTop}>
        <ToTop isShown={isAtEnd} />
      </div>
    </div>
  );
}
