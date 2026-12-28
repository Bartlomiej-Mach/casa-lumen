import { useEffect, useRef, type FocusEvent } from 'react';
import CircleLink from '~/components/ui/CircleLink/CircleLink';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { scrollPageTo } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { architecture } from './Architecture.data';
import { animateArchitecture, getScrollTo } from './Architecture.motion';
import styles from './Architecture.module.scss';

interface Props {
  photo: ImageSource;
  flowers: ImageSource;
}

/**
 * Flowers part like a curtain while the photo behind them grows to the whole screen.
 * It is taller than the screen, so the page then scrolls down it to the quote on the lawn.
 */
export default function Architecture({ photo, flowers }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateArchitecture(root.current!), []);

  // The link can take the keyboard focus before the photo has opened.
  const onFocus = ({ target }: FocusEvent<HTMLElement, HTMLElement>) => {
    if (target.matches(':focus-visible'))
      void scrollPageTo(getScrollTo(root.current!, target), true);
  };

  return (
    <section
      ref={root}
      className={styles.architecture}
      data-theme="day"
      aria-labelledby="architecture-title"
      onFocus={onFocus}
    >
      <div className={styles.stage} data-part="stage">
        <div className={styles.window}>
          <div className={styles.photo} data-part="photo">
            <Image src={photo} alt={architecture.alt} />
          </div>
          <div className={styles.shade} data-part="shade" />
          <div className={styles.headerShade} />

          <h2 id="architecture-title" className={styles.title} data-part="title" data-on-photo>
            {architecture.title}
          </h2>

          <div className={styles.about} data-part="about" data-on-photo>
            <figure className={styles.quote}>
              <blockquote>
                <p className={styles.text}>
                  <SplitWords isMasked>{architecture.quote}</SplitWords>
                </p>
              </blockquote>
              <figcaption className={cx(styles.author, 'text-label-sm')}>
                <SplitWords isMasked>{architecture.author}</SplitWords>
              </figcaption>
            </figure>
            <div className={styles.call} data-part="call">
              <CircleLink href="/#contact">Book a call</CircleLink>
            </div>
          </div>
        </div>

        {/* Where the header is light: the visible part of the photo, later all of the section. */}
        <div className={styles.area} data-photo />

        <div className={styles.flowers}>
          <div data-part="curtain">
            <Image src={flowers} alt="" className={styles.branch} />
          </div>
        </div>
        <div className={cx(styles.flowers, styles.flowersRight)}>
          <div data-part="curtain">
            <Image src={flowers} alt="" className={styles.branch} />
          </div>
        </div>
      </div>
    </section>
  );
}
