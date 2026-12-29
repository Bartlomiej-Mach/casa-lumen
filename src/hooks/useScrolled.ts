import { useEffect, useState } from 'react';

/** Tells whether the page has been scrolled further than `distance` px. */
export function useScrolled(distance: number) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > distance);

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [distance]);

  return isScrolled;
}
