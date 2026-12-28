import { useEffect, useRef, useState, type RefObject } from 'react';

interface Options {
  /** The line that fills up while a slide is shown. It is also the timer. */
  line: RefObject<HTMLElement | null>;
  /** The slides change only while this element is on screen. */
  view: RefObject<HTMLElement | null>;
  active: number;
  /** Time in ms that each slide stays. */
  duration: number;
  /** Stops the timer where it is, for example under the cursor. */
  isHeld: boolean;
  onEnd: () => void;
}

/** Time in ms in which the line of the last slide leaves to the right. */
const LEAVE = 400;

/** Changes slides by itself. The line fills once per slide, from empty to full. Does nothing with reduced motion. */
export function useAutoplay({ line, view, active, duration, isHeld, onEnd }: Options) {
  const timer = useRef<Animation | null>(null);
  const lastFill = useRef<string | null>(null);
  const onEndRef = useRef(onEnd);
  const [isInView, setIsInView] = useState(false);
  const isRunning = isInView && !isHeld;
  const isRunningRef = useRef(isRunning);

  useEffect(() => {
    onEndRef.current = onEnd;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry!.isIntersecting), {
      threshold: 0.6,
    });
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    const element = line.current!;
    const media = window.matchMedia('(prefers-reduced-motion: no-preference)');

    const start = () => {
      if (!media.matches) return;
      const offset = LEAVE / duration;
      const leave = lastFill.current
        ? [
            { transform: lastFill.current, easing: 'ease-out' },
            { transform: 'translateX(100%) scaleX(0)', offset },
          ]
        : [];
      const fill = [
        { transform: 'scaleX(0)', offset: lastFill.current ? offset : 0 },
        { transform: 'scaleX(1)' },
      ];
      const animation = element.animate([...leave, ...fill], { duration, fill: 'forwards' });
      animation.onfinish = () => onEndRef.current();
      if (!isRunningRef.current) animation.pause();
      timer.current = animation;
    };
    const stop = () => {
      if (!timer.current) return;
      lastFill.current = getComputedStyle(element).transform;
      timer.current.onfinish = null;
      timer.current.cancel();
      timer.current = null;
    };
    const restart = () => {
      stop();
      start();
    };

    start();
    media.addEventListener('change', restart);
    return () => {
      media.removeEventListener('change', restart);
      stop();
    };
  }, [line, active, duration]);

  useEffect(() => {
    isRunningRef.current = isRunning;
    // A finished timer must not start again: its slide is already on the way out.
    if (!timer.current || timer.current.playState === 'finished') return;
    if (isRunning) timer.current.play();
    else timer.current.pause();
  }, [isRunning]);
}
