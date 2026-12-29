import Image from '~/components/ui/Image/Image';
import type { ImageSource } from '~/utils/image';
import styles from './PhotoCard.module.scss';

interface Props {
  photo: ImageSource;
  title: string;
  text: string;
}

/** A photo with a few words, set between the apartments. */
export default function PhotoCard({ photo, title, text }: Props) {
  return (
    <div className={styles.card}>
      <Image src={photo} alt="" />
      <div className={styles.text} data-on-photo>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}
