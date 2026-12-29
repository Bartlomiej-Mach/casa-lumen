import { useEffect, useRef } from 'react';
import type { Apartment } from '~/components/apartments/ApartmentCard/ApartmentCard';
import PagePath from '~/components/layout/PagePath/PagePath';
import Button from '~/components/ui/Button/Button';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { typeLabels } from '~/config/apartments';
import { useScrolled } from '~/hooks/useScrolled';
import { useStaggeredArrival } from '~/hooks/useStaggeredArrival';
import { cx } from '~/utils/cx';
import { formatArea } from '~/utils/format';
import type { ImageSource } from '~/utils/image';
import styles from './ApartmentShowcase.module.scss';

interface Props {
  apartment: Omit<Apartment, 'plan' | 'block'>;
  images: { plan: ImageSource; photos: { src: ImageSource; alt: string }[] };
}

/** Scroll in px after which the title moves over to the panel. */
const TITLE_MOVES = 40;

/**
 * Large screens: the plan and the photos scroll on the left, the facts stay on the right, and the
 * title moves there with the first scroll. Phones: the same pictures are a row to swipe through.
 */
export default function ApartmentShowcase({ apartment, images }: Props) {
  const { id, type, floor, bedrooms, area, outdoorArea, ready } = apartment;
  const gallery = useRef<HTMLUListElement>(null);
  const isTitleMoved = useScrolled(TITLE_MOVES);
  useStaggeredArrival(gallery, 500);

  const facts = [
    { label: 'Bedrooms', value: String(bedrooms) },
    { label: 'Interior area', value: formatArea(area) },
    { label: 'Terrace', value: floor > 0 && formatArea(outdoorArea) },
    { label: 'Garden', value: floor === 0 && formatArea(outdoorArea) },
  ];
  const labels = (
    <>
      <p className="text-label">
        <SplitWords isMasked>{typeLabels[type]}</SplitWords>
      </p>
      <p className="text-label-sm">
        <SplitWords isMasked>{`Ready in ${ready}`}</SplitWords>
      </p>
    </>
  );
  const number = (
    <SplitWords isMasked byLetter>
      {`No. ${id}`}
    </SplitWords>
  );

  return (
    <article className={styles.showcase} data-title-moved={isTitleMoved}>
      <PagePath
        items={[
          { label: 'Home', href: '/' },
          { label: 'Apartments', href: '/apartments' },
          { label: id },
        ]}
      />

      <div className={styles.heading}>
        <h1 className={styles.title}>{number}</h1>
        {labels}
      </div>

      <div className={styles.pictures}>
        <ul ref={gallery} className={styles.gallery} role="list" aria-label="Floor plan and photos">
          <li className={styles.plan}>
            <Image src={images.plan} alt={`Floor plan of apartment ${id}`} priority />
          </li>
          {images.photos.map(({ src, alt }) => (
            <li key={alt} className={styles.photo}>
              <Image src={src} alt={alt} />
            </li>
          ))}
        </ul>
        <SwipeLine gallery={gallery} count={images.photos.length + 1} />
      </div>

      <div className={styles.panel}>
        <div className={cx(styles.heading, styles.moved)} aria-hidden="true">
          <p className={styles.title}>{number}</p>
          {labels}
        </div>
        <dl className={styles.facts}>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {value || (
                  <>
                    <span aria-hidden="true">–</span>
                    <span className="visually-hidden">None</span>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <Button href="/contact" variant="outline" className={styles.request}>
          Submit a request
        </Button>
      </div>
    </article>
  );
}

interface SwipeLineProps {
  gallery: { current: HTMLElement | null };
  count: number;
}

/** Shows which part of the row is on screen. It follows the finger. */
function SwipeLine({ gallery, count }: SwipeLineProps) {
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const row = gallery.current!;
    const update = () => {
      const distance = row.scrollWidth - row.clientWidth;
      const position = distance > 0 ? row.scrollLeft / distance : 0;
      line.current!.style.setProperty('--position', String(Math.min(Math.max(position, 0), 1)));
      // A row that scrolls has to be reachable with the keyboard, a column does not.
      if (distance > 0) row.tabIndex = 0;
      else row.removeAttribute('tabindex');
    };

    const resize = new ResizeObserver(update);
    resize.observe(row);
    row.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      row.removeEventListener('scroll', update);
    };
  }, [gallery]);

  return (
    <span className={styles.line} aria-hidden="true">
      <span ref={line} style={{ width: `${100 / count}%`, '--steps': count - 1 } as object} />
    </span>
  );
}
