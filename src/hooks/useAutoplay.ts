import { useEffect, useRef, useState, type RefObject } from 'react';

interface Options {
  /**
   * The controls. Slides change only while they are on screen, and every [data-countdown] line
   * in them fills up while a slide is shown. The first line is also the timer.
   */
  view: RefObject<HTMLElement | null>;
  active: number;
  /** Another number starts the time of the same slide again. */
  round?: number;
  /** Time in ms that each slide stays. */
  duration: number;
  /** Stops the timer where it is, for example under the cursor. */
  isHeld: boolean;
  onEnd: () => void;
}

/** Time in ms in which the line of the last slide leaves to the right. */
const LEAVE = 400;

/** Changes slides by itself. The line fills once per slide, from empty to full. Does nothing with reduced motion. */
export function useAutoplay({ view, active, round = 0, duration, isHeld, onEnd }: Options) {
  const timers = useRef<Animation[]>([]);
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
    const lines = [...view.current!.querySelectorAll<HTMLElement>('[data-countdown]')];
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
      timers.current = lines.map((line) =>
        line.animate([...leave, ...fill], { duration, fill: 'forwards' }),
      );
      timers.current[0]!.onfinish = () => onEndRef.current();
      if (!isRunningRef.current) timers.current.forEach((timer) => timer.pause());
    };
    const stop = () => {
      if (!timers.current.length) return;
      lastFill.current = getFill(timers.current[0]!, duration);
      timers.current[0]!.onfinish = null;
      timers.current.forEach((timer) => timer.cancel());
      timers.current = [];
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
  }, [view, active, round, duration]);

  useEffect(() => {
    isRunningRef.current = isRunning;
    // A finished timer must not start again: its slide is already on the way out.
    for (const timer of timers.current) {
      if (timer.playState === 'finished') continue;
      if (isRunning) timer.play();
      else timer.pause();
    }
  }, [isRunning]);
}

/** How full the lines are. Read from the time, because a line that is not displayed has no style. */
function getFill(timer: Animation, duration: number) {
  const time = Number(timer.currentTime ?? 0);
  return `scaleX(${Math.min(Math.max((time - LEAVE) / (duration - LEAVE), 0), 1)})`;
}
