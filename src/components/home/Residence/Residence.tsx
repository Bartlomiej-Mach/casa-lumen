import { useEffect, useRef, type FocusEvent } from 'react';
import Button from '~/components/ui/Button/Button';
import Image from '~/components/ui/Image/Image';
import Logo from '~/components/ui/Logo/Logo';
import RouteMap from '~/components/ui/RouteMap/RouteMap';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { scrollPageTo } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { coast, intro, route } from './Residence.data';
import { animateResidence, getScrollTo, SIDEWAYS_QUERY } from './Residence.motion';
import styles from './Residence.module.scss';

interface Props {
  photo: ImageSource;
  flowers: { hanging: ImageSource; standing: ImageSource };
}

/**
 * One wide scene in three parts. On wide screens the page scroll moves it to the side;
 * on phones, tablets and with reduced motion the parts follow one another down the page.
 */
export default function Residence({ photo, flowers }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateResidence(root.current!), []);

  // The link can take the keyboard focus while its part of the scene is off screen.
  const onFocus = ({ target }: FocusEvent) => {
    if (!target.matches(':focus-visible') || !window.matchMedia(SIDEWAYS_QUERY).matches) return;
    void scrollPageTo(getScrollTo(root.current!, target), true);
  };

  return (
    <section
      ref={root}
      id="residence"
      className={styles.residence}
      data-theme="day"
      aria-labelledby="residence-title"
      onFocus={onFocus}
    >
      <div className={styles.stage} data-part="stage">
        <div className={styles.track} data-part="track">
          <div className={styles.intro} data-part="intro">
            <div className={styles.startFlowers}>
              <div data-part="start-flowers">
                <Image src={flowers.hanging} alt="" />
              </div>
            </div>
            <div className={styles.middleFlowers}>
              <div data-part="middle-flowers">
                <Image src={flowers.standing} alt="" />
              </div>
            </div>
            <p className="text-label">
              <SplitWords isMasked>{intro.label}</SplitWords>
            </p>
            <h2 id="residence-title" className={cx(styles.introTitle, styles.display)}>
              <SplitWords isMasked>{intro.title}</SplitWords>
            </h2>
            <p className={styles.introText}>
              <SplitWords isMasked>{intro.text}</SplitWords>
            </p>
            <div className={styles.introLogo} data-part="intro-logo">
              <Logo />
            </div>
          </div>

          <div className={styles.coast}>
            <h3 className={styles.coastTitle} data-part="coast-title">
              {coast.title.map((line) => (
                <span key={line} data-part="coast-line">
                  <SplitWords isMasked byLetter>
                    {line}
                  </SplitWords>
                </span>
              ))}
            </h3>
            <div className={styles.photo} data-part="photo-frame">
              <div className={styles.photoInner} data-part="photo">
                <Image src={photo} alt={coast.photoAlt} />
              </div>
            </div>
            <div className={styles.coastText} data-part="coast-text">
              <h4 className={styles.display}>
                <SplitWords isMasked>{coast.subtitle}</SplitWords>
              </h4>
              <p>
                <SplitWords isMasked>{coast.text}</SplitWords>
              </p>
              <Button href="/apartments" data-part="coast-link">
                {coast.link}
              </Button>
            </div>
          </div>

          <div className={styles.places} data-part="places">
            <div className={styles.endFlowers}>
              <div data-part="end-flowers">
                <Image src={flowers.hanging} alt="" />
              </div>
            </div>
            <h3 className={styles.placesTitle}>
              {route.title.map((line) => (
                <span key={line} data-part="places-line">
                  {line}{' '}
                </span>
              ))}
            </h3>
            <RouteMap
              className={styles.route}
              places={route.places}
              start={route.start}
              end={route.end}
              width={route.width}
              height={route.height}
              mark={<Logo />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
