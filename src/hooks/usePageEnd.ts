import { useEffect, useState } from 'react';

/** Tells whether the visitor has reached the end of the page. */
export function usePageEnd() {
  const [isAtEnd, setIsAtEnd] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setIsAtEnd(distance > 0 && window.scrollY / distance > 0.99);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return isAtEnd;
}
