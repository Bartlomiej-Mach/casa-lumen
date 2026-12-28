import { useEffect, useState } from 'react';
import Annotation from '~/components/home/Annotation/Annotation';
import DayNightToggle from '~/components/home/DayNightToggle/DayNightToggle';
import Image from '~/components/ui/Image/Image';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { site } from '~/config/site';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { annotations } from './Hero.data';
import styles from './Hero.module.scss';

interface Props {
  day: ImageSource;
  night: ImageSource;
}

export default function Hero({ day, night }: Props) {
  const [isNight, setIsNight] = useState(false);
  const [canLoadNight, setCanLoadNight] = useState(false);
  const [isNightLoaded, setIsNightLoaded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  // The night photo waits for the page to finish loading, so it never competes with the day one.
  useEffect(() => {
    let timer = 0;
    const load = () => {
      timer = window.setTimeout(() => setCanLoadNight(true), 1000);
    };

    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', load);
    };
  }, []);

  const toggleNight = () => {
    const next = !isNight;
    setIsNight(next);
    setCanLoadNight(true);
    document.documentElement.dataset.theme = next ? 'night' : 'day';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#101a2e' : '#f6f1e8');
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-on-photo data-photo>
      {/* Always a square that shares its coordinates with the photo, so points need no JavaScript. */}
      <div className={styles.stage}>
        <div className={styles.zoom} data-hero-photo>
          <div className={styles.photo}>
            <Image
              src={day}
              alt="Casa Lumen: white and stone houses with bougainvillea around a long pool"
              priority
            />
          </div>
          {canLoadNight && (
            <div className={cx(styles.photo, !(isNight && isNightLoaded) && styles.hidden)}>
              <Image src={night} alt="" onLoad={() => setIsNightLoaded(true)} />
            </div>
          )}
        </div>
      </div>

      <div className={styles.shade} />

      <div className={cx(styles.content, 'container')} data-hero-text>
        <h1 id="hero-title" className="text-hero">
          <SplitWords isMasked byLetter>
            {site.name}
          </SplitWords>
        </h1>
        <p className="text-tagline">
          <SplitWords isMasked>{site.tagline}</SplitWords>
        </p>
        <DayNightToggle isNight={isNight} onToggle={toggleNight} />
      </div>

      <div className={styles.stage} data-hero-points>
        {annotations.map((annotation) => (
          <Annotation
            key={annotation.id}
            {...annotation}
            isOpen={openId === annotation.id}
            onOpen={() => setOpenId(annotation.id)}
            onClose={() => setOpenId((current) => (current === annotation.id ? null : current))}
          />
        ))}
      </div>
    </section>
  );
}
