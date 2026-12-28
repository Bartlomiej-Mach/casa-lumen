import { Fragment, type CSSProperties } from 'react';
import styles from './SplitWords.module.scss';

interface Props {
  children: string;
  /** Hides each word outside its own line, so it can slide in from behind an invisible edge. */
  isMasked?: boolean;
}

/** Text whose words can move one by one: animate [data-word]; --index is the place in the text. */
export default function SplitWords({ children, isMasked = false }: Props) {
  return children.split(' ').map((text, index) => {
    const word = (
      <span className={styles.word} style={{ '--index': index } as CSSProperties} data-word>
        {text}
      </span>
    );

    return (
      <Fragment key={index}>
        {isMasked ? <span className={styles.mask}>{word}</span> : word}{' '}
      </Fragment>
    );
  });
}
