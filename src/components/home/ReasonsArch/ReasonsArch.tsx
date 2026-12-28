import { useEffect, useRef } from 'react';
import ArcText from '~/components/ui/ArcText/ArcText';
import Logo from '~/components/ui/Logo/Logo';
import { PINNED_QUERY } from '~/scripts/motion';
import { cx } from '~/utils/cx';
import { animateArch } from './ReasonsArch.motion';
import styles from './ReasonsArch.module.scss';

const TITLE = 'Three reasons to live in the light';

/**
 * An arch in the page colour rises over the pinned hero, grows and fills the screen.
 * Without motion it is a still section whose dome overlaps the end of the hero.
 */
export default function ReasonsArch() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const arch = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const dome = useRef<HTMLDivElement>(null);
  const arc = useRef<SVGGElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLParagraphElement>(null);

  useEffect(
    () =>
      animateArch({
        root: root.current!,
        stage: stage.current!,
        arch: arch.current!,
        content: content.current!,
        dome: dome.current!,
        arc: arc.current!,
        details: details.current!,
        logo: logo.current!,
        line: line.current!,
        label: label.current!,
      }),
    [],
  );

  // The arch can cover the hero while its buttons still take focus: scroll back to show them.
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
    <section ref={root} className={styles.section} aria-labelledby="reasons-title">
      <div ref={stage} className={styles.stage}>
        <div ref={arch} className={styles.arch} data-cover />

        <div ref={content} className={styles.content}>
          <h2 id="reasons-title" className="visually-hidden">
            {TITLE}
          </h2>
          <div ref={dome} className={styles.dome}>
            <ArcText ref={arc}>{TITLE}</ArcText>
          </div>
          <div ref={details} className={styles.details}>
            <div ref={logo} className={styles.logo}>
              <Logo />
            </div>
            <span ref={line} className={styles.line} />
            <p ref={label} className={cx(styles.label, 'text-label')}>
              Sun, stone and sea, all year round
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
