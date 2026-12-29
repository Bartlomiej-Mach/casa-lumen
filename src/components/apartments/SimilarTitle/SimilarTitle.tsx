import RisingArch from '~/components/layout/RisingArch/RisingArch';
import type { AddContent } from '~/components/layout/RisingArch/RisingArch.motion';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import styles from './SimilarTitle.module.scss';

/** The letters come up while the arch opens, before the line. */
const addTitle: AddContent = ({ gsap, timeline, getPart }) => {
  const letters = getPart('title').querySelectorAll('[data-letter]');

  gsap.set(letters, { yPercent: 135 });
  timeline.to(
    letters,
    { yPercent: 0, duration: 22, stagger: { amount: 20 }, ease: 'sine.out' },
    68,
  );
};

/** The arch over the amenities, which opens the list of similar apartments. */
export default function SimilarTitle() {
  return (
    <RisingArch labelledBy="similar-title" addContent={addTitle} className={styles.arch}>
      <h2 id="similar-title" className={styles.title} data-part="title">
        {['Similar', 'options'].map((word) => (
          <span key={word}>
            <SplitWords isMasked byLetter>
              {word}
            </SplitWords>
          </span>
        ))}
      </h2>
    </RisingArch>
  );
}
