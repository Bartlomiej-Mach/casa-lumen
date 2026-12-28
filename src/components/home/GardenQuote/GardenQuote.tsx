import { useEffect, useRef } from 'react';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { pinnedMotion } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { quote } from './GardenQuote.data';
import styles from './GardenQuote.module.scss';

interface Props {
  day: ImageSource;
  night: ImageSource;
}

const ALT = 'The residence from the garden, with palms and olive trees around the pool';

/** The photo comes to a stop at its lower edge, then the quote appears word by word on the water. */
export default function GardenQuote({ day, night }: Props) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLElement>(null);

  useEffect(
    () =>
      pinnedMotion((gsap) => {
        const words = root.current!.querySelectorAll('[data-word]');
        gsap.set(words, { opacity: 0, y: 20 });
        gsap.set(shade.current, { opacity: 0 });
        gsap.set(caption.current, { opacity: 0, y: 20 });

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: root.current,
              // From the moment the photo stops until it moves on.
              start: () => `top+=${stage.current!.offsetHeight} bottom`,
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(shade.current, { opacity: 1, duration: 30 }, 0)
          .to(words, { opacity: 1, y: 0, duration: 12, stagger: { amount: 45 } }, 6)
          .to(caption.current, { opacity: 1, y: 0, duration: 12 }, 62)
          // Time to read before the section leaves.
          .to({}, { duration: 26 });
      }),
    [],
  );

  return (
    <section ref={root} className={styles.garden} aria-label="From the architects">
      <div ref={stage} className={styles.stage}>
        {/* Only the photo of the current theme is displayed, so only that one is downloaded. */}
        <div className={cx(styles.photo, styles.day)}>
          <Image src={day} alt={ALT} />
        </div>
        <div className={cx(styles.photo, styles.night)}>
          <Image src={night} alt={ALT} />
        </div>

        {/* The sky has the page colour, so the header turns light only over the parts below it. */}
        <div className={cx(styles.area, styles.house)} data-photo />
        <div className={cx(styles.area, styles.trees)} data-photo />

        <div className={styles.sideShade} />
        <div ref={shade} className={styles.shade} />

        <figure className={styles.quote} data-on-photo>
          <blockquote>
            <p className={cx(styles.text, 'text-h3')}>
              <SplitWords>{quote.text}</SplitWords>
            </p>
          </blockquote>
          <figcaption ref={caption} className={styles.caption}>
            <strong className="text-label-sm">{quote.author}</strong>
            <span>{quote.company}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
