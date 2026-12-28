import {
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import Image from '~/components/ui/Image/Image';
import SliderControls from '~/components/ui/SliderControls/SliderControls';
import SplitWords from '~/components/ui/SplitWords/SplitWords';
import { useAutoplay } from '~/hooks/useAutoplay';
import { cx } from '~/utils/cx';
import type { ImageSource } from '~/utils/image';
import { reasons, type ReasonId } from './ReasonsSlider.data';
import styles from './ReasonsSlider.module.scss';

interface Props {
  images: Partial<Record<ReasonId, ImageSource>>;
}

/** Shortest swipe in px that changes the slide. */
const SWIPE = 40;
/** Time in ms before the next slide appears by itself. */
const DURATION = 3000;

export default function ReasonsSlider({ images }: Props) {
  const [{ active, previous, step, isByUser }, setSlide] = useState({
    active: 0,
    previous: -1,
    step: 1,
    isByUser: false,
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const line = useRef<HTMLSpanElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  const move = (direction: 1 | -1, byUser = true) =>
    setSlide((slide) => ({
      active: (slide.active + direction + reasons.length) % reasons.length,
      previous: slide.active,
      step: direction,
      isByUser: byUser,
    }));

  useAutoplay({
    line,
    view: controls,
    active,
    duration: DURATION,
    isHeld: isHovered || isFocused,
    onEnd: () => move(1, false),
  });

  // Keyboard focus stops the slides; a click with the mouse does not.
  const onFocus = (event: FocusEvent) => setIsFocused(event.target.matches(':focus-visible'));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX;
  };

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= SWIPE) move(distance < 0 ? 1 : -1);
  };

  const getState = (index: number) => {
    if (index === active) return 'active';
    return index === previous ? 'leaving' : 'waiting';
  };

  const hasMoved = previous !== -1;
  const current = reasons[active]!;

  return (
    <section
      className={cx(styles.slider, 'container')}
      style={{ '--step': step } as CSSProperties}
      aria-roledescription="carousel"
      aria-label="Three reasons to live in the light"
      data-moved={hasMoved || undefined}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={() => setIsFocused(false)}
    >
      {reasons.map(({ id, title, text, alt }, index) => (
        <div
          key={id}
          className={styles.slide}
          data-state={getState(index)}
          aria-hidden={index !== active}
        >
          <h3 className={cx(styles.title, 'text-section')}>
            <SplitWords isMasked>{title}</SplitWords>
          </h3>
          <div
            className={styles.image}
            onPointerEnter={(event) => setIsHovered(event.pointerType === 'mouse')}
            onPointerLeave={() => setIsHovered(false)}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <Image src={images[id]} alt={alt} draggable={false} />
          </div>
          <p className={styles.text}>
            <SplitWords isMasked>{text}</SplitWords>
          </p>
        </div>
      ))}

      <SliderControls
        ref={controls}
        className={styles.controls}
        active={active}
        count={reasons.length}
        item="reason"
        line={line}
        isCountdown
        onMove={move}
      />

      {/* Screen readers hear only the changes that the user made. */}
      <p className="visually-hidden" aria-live="polite">
        {isByUser && `${active + 1} of ${reasons.length}: ${current.title}. ${current.text}`}
      </p>
    </section>
  );
}
