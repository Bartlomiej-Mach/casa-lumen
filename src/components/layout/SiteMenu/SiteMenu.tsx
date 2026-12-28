import type { CSSProperties } from 'react';
import Image from '~/components/ui/Image/Image';
import Logo from '~/components/ui/Logo/Logo';
import RollingText from '~/components/ui/RollingText/RollingText';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { contact, navigation } from '~/config/site';
import type { ImageSource } from '~/utils/image';
import styles from './SiteMenu.module.scss';

interface Props {
  path: string;
  photo: ImageSource;
}

/**
 * Full-screen menu under the header: an arch of Midnight rises and covers the page, then the links
 * come in. Static HTML; SiteMenu.motion.ts only switches it, the styles do the rest.
 */
export default function SiteMenu({ path, photo }: Props) {
  return (
    <div id="site-menu" className={styles.panel} data-theme="night" hidden>
      <div className={styles.arch} data-menu-arch />
      <div className={styles.content} data-menu-content>
        <p className={styles.tagline}>
          <SplitWords isMasked>Follow the light</SplitWords>
        </p>
        <nav aria-label="Main">
          <ul className={styles.list} role="list">
            {navigation.map(({ label, href }, index) => (
              <li key={href} style={{ '--index': index } as CSSProperties}>
                <a href={href} aria-current={getCurrent(path, href)}>
                  <RollingText isStaggered>{label}</RollingText>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className={styles.contact}>
          <a href={contact.phone.href} className="text-label">
            <RollingText>{contact.phone.label}</RollingText>
          </a>
          <span className="text-label-sm">{contact.address.join(', ')}</span>
        </address>
        <div className={styles.logo} data-theme="day" data-on-photo>
          <Logo />
        </div>
      </div>
      <div className={styles.photo}>
        <Image src={photo} alt="" />
      </div>
    </div>
  );
}

/** The page itself, or the section that a page such as a single apartment belongs to. */
function getCurrent(path: string, href: string) {
  const page = path.replace(/\/$/, '') || '/';
  if (page === href) return 'page';
  return href !== '/' && page.startsWith(`${href}/`) ? 'true' : undefined;
}
