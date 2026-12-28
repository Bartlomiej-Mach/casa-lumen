import Carousel from '~/components/ui/Carousel/Carousel';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { reasons, type ReasonId } from './ReasonsSlider.data';
import styles from './ReasonsSlider.module.scss';

interface Props {
  images: Partial<Record<ReasonId, ImageSource>>;
}

export default function ReasonsSlider({ images }: Props) {
  return (
    <Carousel
      slides={reasons}
      label="Three reasons to live in the light"
      item="reason"
      duration={3000}
      announce={({ title, text }) => `${title}. ${text}`}
      className={cx(styles.slider, 'container')}
      controlsClassName={styles.controls}
    >
      {({ id, title, text, alt }, photo) => (
        <>
          <h3 className={cx(styles.title, 'text-section')}>
            <SplitWords isMasked>{title}</SplitWords>
          </h3>
          <div {...photo} className={styles.image}>
            <Image src={images[id]} alt={alt} draggable={false} />
          </div>
          <p className={styles.text}>
            <SplitWords isMasked>{text}</SplitWords>
          </p>
        </>
      )}
    </Carousel>
  );
}
