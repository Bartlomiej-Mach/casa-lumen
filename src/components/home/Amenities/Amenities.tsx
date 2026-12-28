import Carousel from '~/components/ui/Carousel/Carousel';
import CircleLink from '~/components/ui/CircleLink/CircleLink';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import type { ImageSource } from '~/utils/image';
import { amenities, type AmenityId } from './Amenities.data';
import styles from './Amenities.module.scss';

interface Props {
  images: Partial<Record<AmenityId, ImageSource>>;
}

/** Slides as large as the screen. Large screens show their names, smaller ones the arrows. */
export default function Amenities({ images }: Props) {
  return (
    <section
      className={styles.amenities}
      aria-labelledby="amenities-title"
      data-theme="day"
      data-photo
      data-on-photo
    >
      <h2 id="amenities-title" className="visually-hidden">
        Life at the residence
      </h2>

      <Carousel
        slides={amenities}
        label="Amenities"
        item="amenity"
        duration={5000}
        announce={({ name, text }) => `${name}. ${text}`}
        getName={({ name }) => name}
        isHeldByPhoto={false}
        aside={
          <CircleLink href="/#contact" className={styles.call}>
            Book a call
          </CircleLink>
        }
        className={styles.slider}
        controlsClassName={styles.controls}
      >
        {({ id, name, text, alt }, photo) => (
          <>
            <div {...photo} className={styles.photo}>
              <Image src={images[id]} alt={alt} draggable={false} />
            </div>
            <div className={styles.about}>
              <h3 className="text-label">
                <SplitWords isMasked>{name}</SplitWords>
              </h3>
              <p className={styles.text}>
                <SplitWords isMasked>{text}</SplitWords>
              </p>
            </div>
          </>
        )}
      </Carousel>
    </section>
  );
}
