import RisingArch from '~/components/layout/RisingArch/RisingArch';
import ArcText from '~/components/ui/ArcText/ArcText';
import Logo from '~/components/ui/Logo/Logo';
import { addReasons } from './ReasonsArch.motion';
import styles from './ReasonsArch.module.scss';

const TITLE = 'Three reasons to live in the light';

/** The arch over the hero: the title along its edge, the logo and a line in the middle. */
export default function ReasonsArch() {
  return (
    <RisingArch
      labelledBy="reasons-title"
      dome={<ArcText>{TITLE}</ArcText>}
      label="Sun, stone and sea, all year round"
      addContent={addReasons}
    >
      <h2 id="reasons-title" className="visually-hidden">
        {TITLE}
      </h2>
      <div className={styles.logo} data-part="logo">
        <Logo />
      </div>
    </RisingArch>
  );
}
