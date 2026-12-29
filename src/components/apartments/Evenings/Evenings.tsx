import { useEffect, useRef } from 'react';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import type { ImageSource } from '~/utils/image';
import { evenings } from './Evenings.data';
import { animateEvenings } from './Evenings.motion';
import styles from './Evenings.module.scss';

interface Props {
  photo: ImageSource;
}

/** A tall photo under the list. It and its title scroll at their own pace, then it narrows for the contact. */
export default function Evenings({ photo }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateEvenings(root.current!), []);

  return (
    <section ref={root} className={styles.evenings} data-photo aria-labelledby="evenings-title">
      <div className={styles.window} data-part="window">
        <div className={styles.photo} data-part="photo">
          <Image src={photo} alt={evenings.alt} />
        </div>
        <div className={styles.shade} />
        <div className={styles.headerShade} />

        <div className={styles.text} data-part="text" data-on-photo>
          <h2 id="evenings-title" className={styles.title}>
            {evenings.title.map((word) => (
              <span key={word}>
                <SplitWords isMasked byLetter>
                  {word}
                </SplitWords>
              </span>
            ))}
          </h2>
          <p className={styles.subtitle} data-part="subtitle">
            <SplitWords isMasked>{evenings.subtitle}</SplitWords>
          </p>
        </div>
      </div>
    </section>
  );
}
