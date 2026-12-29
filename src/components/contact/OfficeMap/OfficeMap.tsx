import { useEffect, useRef, type CSSProperties } from 'react';
import map from '~/assets/images/contact/map.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import Logo from '~/components/ui/Logo/Logo';
import RollingText from '~/components/ui/RollingText/RollingText';
import { contact } from '~/config/site';
import { cx } from '~/utils/cx';
import { bay, places, street } from './OfficeMap.data';
import { animateMap } from './OfficeMap.motion';
import styles from './OfficeMap.module.scss';

/** One drawing in layers, so that the sea and the street can move. Phones see its middle. */
export default function OfficeMap() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateMap(root.current!), []);

  const layer = (part: string, className?: string) => (
    <Icon
      src={map}
      part={part}
      width="100%"
      height="100%"
      className={cx(styles.layer, className)}
    />
  );

  return (
    <section ref={root} className={styles.map} aria-label="Map of the sales office">
      <div className={styles.plane}>
        {layer('water-shallow')}
        {layer('water-middle', styles.middle)}
        {layer('water-deep', styles.deep)}
        {layer('land', styles.land)}
        <div className={styles.layer} data-part="street">
          {layer('street')}
        </div>
        {layer('landmarks')}

        <ul className={cx(styles.names, 'text-label-sm')} role="list">
          {places.map(({ name, x, y, isByOffice }) => (
            <li
              key={name}
              className={cx(isByOffice && styles.byOffice)}
              style={{ '--x': x, '--y': y } as CSSProperties}
            >
              <span className={styles.place} data-part="name">
                {name}
              </span>
            </li>
          ))}
          <li className={cx(styles.street, styles.byOffice)}>
            <span data-part="name">{street}</span>
          </li>
          <li className={cx(styles.bay, 'text-tagline')}>
            <span data-part="name">{bay}</span>
          </li>
        </ul>

        <div className={styles.office} data-part="office">
          <div className={styles.card} data-part="card" data-on-photo>
            <p>
              <strong className="text-label">{contact.office}</strong>
              <span className="text-label-sm">{contact.hours}</span>
            </p>
            <Logo />
          </div>
        </div>
      </div>

      <ul className={cx(styles.socials, 'text-label-sm')} role="list" aria-label="Social media">
        {contact.socials.map(({ label, name, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={name}>
              <RollingText>{label}</RollingText>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
