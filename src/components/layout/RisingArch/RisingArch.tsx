import { useEffect, useRef, type ReactNode } from 'react';
import { PINNED_QUERY } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import { animateArch, type AddContent } from './RisingArch.motion';
import styles from './RisingArch.module.scss';

interface Props {
  /** The id of the heading. */
  labelledBy: string;
  /** Runs along the edge of the arch, for example <ArcText>. */
  dome?: ReactNode;
  /** Stands in the middle of the arch, above the line. */
  children: ReactNode;
  /** Small text under the line. */
  label?: string;
  /** Animates what the section puts on the arch. Declare it outside the component. */
  addContent: AddContent;
  className?: string | undefined;
}

/**
 * An arch in the page colour rises over the section before it, grows and fills the screen.
 * Put both inside <Opening>. Without motion it is a still section.
 */
export default function RisingArch(props: Props) {
  const { labelledBy, dome, children, label, addContent, className } = props;
  const root = useRef<HTMLElement>(null);

  useEffect(() => animateArch(root.current!, addContent), [addContent]);

  // The arch can cover the section while its links still take focus: scroll back to show them.
  useEffect(() => {
    const opening = root.current?.closest('[data-opening]');

    const onFocus = ({ target }: Event) => {
      const section = root.current;
      if (!section || !(target instanceof Element) || section.contains(target)) return;
      if (!target.matches(':focus-visible') || !window.matchMedia(PINNED_QUERY).matches) return;

      const start = section.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > start) window.scrollTo({ top: start, behavior: 'instant' });
    };

    opening?.addEventListener('focusin', onFocus);
    return () => opening?.removeEventListener('focusin', onFocus);
  }, []);

  return (
    <section ref={root} className={cx(styles.section, className)} aria-labelledby={labelledBy}>
      <div className={styles.stage} data-part="stage">
        <div className={styles.arch} data-part="arch" data-cover />

        <div className={styles.content} data-part="content">
          {dome && (
            <div className={styles.dome} data-part="dome">
              {dome}
            </div>
          )}
          <div className={styles.details} data-part="details">
            {children}
            <span className={styles.line} data-part="line" />
            {label && (
              <p className="text-label" data-part="label">
                {label}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
