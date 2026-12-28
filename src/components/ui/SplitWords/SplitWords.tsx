import { Fragment, type CSSProperties } from 'react';
import styles from './SplitWords.module.scss';

interface Props {
  children: string;
  /** Hides each word outside its own line, so it can slide in from behind an invisible edge. */
  isMasked?: boolean;
  /** Splits the words further: animate [data-letter]. For short, large titles. */
  byLetter?: boolean;
}

/** Text whose words can move one by one: animate [data-word]; --index and --letter are the places in the text. */
export default function SplitWords({ children, isMasked = false, byLetter = false }: Props) {
  let letters = 0;
  const words = children.split(' ').map((text, index) => {
    const word = (
      <span className={styles.word} style={{ '--index': index } as CSSProperties} data-word>
        {byLetter
          ? [...text].map((letter, place) => (
              <span
                key={place}
                className={styles.word}
                style={{ '--letter': letters++ } as CSSProperties}
                data-letter
              >
                {letter}
              </span>
            ))
          : text}
      </span>
    );

    return (
      <Fragment key={index}>
        {isMasked ? <span className={styles.mask}>{word}</span> : word}{' '}
      </Fragment>
    );
  });

  if (!byLetter) return words;

  // Screen readers would spell out single letters, so they get the plain text.
  return (
    <>
      <span className="visually-hidden">{children} </span>
      <span aria-hidden="true">{words}</span>
    </>
  );
}
