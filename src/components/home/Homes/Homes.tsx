import Button from '~/components/ui/Button/Button';
import Carousel from '~/components/ui/Carousel/Carousel';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import type { ImageSource } from '~/utils/image';
import { homes, type HomeType } from './Homes.data';
import styles from './Homes.module.scss';

interface Props {
  images: Partial<Record<HomeType, ImageSource>>;
}

/** The three types of apartments, one per slide. */
export default function Homes({ images }: Props) {
  return (
    <section className={styles.homes} aria-labelledby="homes-title" data-theme="day">
      <h2 id="homes-title" className="visually-hidden">
        Our homes
      </h2>

      <Carousel
        slides={homes}
        label="Types of apartments"
        item="apartment type"
        duration={5000}
        announce={({ title, text }) => `${title}. ${text}`}
        hasEntrance
        className={styles.slider}
        controlsClassName={styles.controls}
      >
        {({ id, title, bedrooms, area, text, link, alt }, photo) => (
          <>
            <h3 className={styles.title}>
              <SplitWords isMasked>{title}</SplitWords>
            </h3>
            <div {...photo} className={styles.photo}>
              <Image src={images[id]} alt={alt} draggable={false} />
            </div>
            <dl className={styles.facts}>
              <div>
                <dt>Bedrooms</dt>
                <dd>
                  <SplitWords isMasked>{bedrooms}</SplitWords>
                </dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>
                  <SplitWords isMasked>{area}</SplitWords>
                </dd>
              </div>
            </dl>
            <div className={styles.about}>
              <p>
                <SplitWords isMasked>{text}</SplitWords>
              </p>
              <Button variant="outline" href="/apartments" data-fade>
                {link}
              </Button>
            </div>
          </>
        )}
      </Carousel>
    </section>
  );
}
