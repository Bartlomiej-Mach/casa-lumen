import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import SlideNames from '~/components/ui/SlideNames/SlideNames';
import SliderControls from '~/components/ui/SliderControls/SliderControls';
import { useAutoplay } from '~/hooks/useAutoplay';
import { cx } from '~/utils/cx';
import styles from './Carousel.module.scss';

interface Props<Slide> {
  slides: Slide[];
  /** Name of the whole carousel, for screen readers. */
  label: string;
  /** What one slide is called, for the names of the arrows. */
  item: string;
  /** Time in ms before the next slide appears by itself. */
  duration: number;
  /** What a screen reader says after the user changes the slide. */
  announce: (slide: Slide) => string;
  /**
   * The parts of one slide. They become direct children of the carousel grid, and all slides share
   * the same cells. Spread `photo` on the box of the photo. Text moves when it is in <SplitWords isMasked>,
   * anything with data-fade fades.
   */
  children: (slide: Slide, photo: ComponentPropsWithoutRef<'div'>) => ReactNode;
  /** The first slide arrives like the others when the carousel scrolls into view. */
  hasEntrance?: boolean;
  /** Adds a list of the slides, next to the arrows. The parent decides which of them is displayed. */
  getName?: (slide: Slide) => string;
  /** The slides wait while the cursor is on the photo. Not for a photo as large as the screen. */
  isHeldByPhoto?: boolean;
  /** Something that stays on screen while the slides change; part of the same grid. */
  aside?: ReactNode;
  className?: string | undefined;
  controlsClassName?: string | undefined;
}

/** Shortest swipe in px that changes the slide. */
const SWIPE = 40;
/** Time in ms in which the next slide arrives. Until then another move is ignored. */
const ARRIVAL = 1100;

/** Slides that change by themselves, with arrows, swipes and arrow keys. The parent sets the layout. */
export default function Carousel<Slide extends { id: string }>(props: Props<Slide>) {
  const { slides, label, item, duration, announce, children, getName, aside } = props;
  const { hasEntrance = false, isHeldByPhoto = true } = props;
  const [{ active, previous, step, isByUser }, setSlide] = useState({
    active: 0,
    previous: -1,
    step: 1,
    isByUser: false,
  });
  const [entrance, setEntrance] = useState<'none' | 'waiting' | 'done'>('none');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const lockedUntil = useRef(0);

  /** False while a slide is still on its way in. Without motion slides change at once. */
  const startMove = () => {
    const now = performance.now();
    if (now < lockedUntil.current) return false;
    const hasMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    lockedUntil.current = hasMotion ? now + ARRIVAL : 0;
    return true;
  };

  const goTo = (index: number, direction: 1 | -1, byUser = true) => {
    if (index === active || !startMove()) return;
    setSlide({ active: index, previous: active, step: direction, isByUser: byUser });
  };
  const move = (direction: 1 | -1, byUser = true) =>
    goTo((active + direction + slides.length) % slides.length, direction, byUser);

  useAutoplay({
    view: controls,
    active,
    duration,
    isHeld: isHovered || isFocused,
    onEnd: () => move(1, false),
  });

  useEffect(() => {
    const element = root.current!;
    const canMove = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    // Already on screen or above it: hiding it now would only flash.
    if (!hasEntrance || !canMove || element.getBoundingClientRect().top < window.innerHeight)
      return;

    setEntrance('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry!.isIntersecting) return;
        startMove();
        setEntrance('done');
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasEntrance]);

  // Keyboard focus stops the slides; a click with the mouse does not.
  const onFocus = (event: FocusEvent) => setIsFocused(event.target.matches(':focus-visible'));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    // A link inside the slide disappears with it, so the focus goes to the arrows.
    if ((event.target as Element).closest('[data-state]')) {
      controls.current!.querySelector<HTMLElement>('button:last-of-type')!.focus();
    }
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  const photo: ComponentPropsWithoutRef<'div'> = {
    onPointerEnter: (event: PointerEvent) =>
      setIsHovered(isHeldByPhoto && event.pointerType === 'mouse'),
    onPointerLeave: () => setIsHovered(false),
    onPointerDown: (event: PointerEvent) => {
      swipeStart.current = event.pointerType === 'mouse' ? null : event.clientX;
    },
    onPointerUp: (event: PointerEvent) => {
      if (swipeStart.current === null) return;
      const distance = event.clientX - swipeStart.current;
      swipeStart.current = null;
      if (Math.abs(distance) >= SWIPE) move(distance < 0 ? 1 : -1);
    },
    onPointerCancel: () => (swipeStart.current = null),
  };

  const getState = (index: number) => {
    if (index === active) return 'active';
    return index === previous ? 'leaving' : 'waiting';
  };

  return (
    <div
      ref={root}
      className={cx(styles.carousel, props.className)}
      style={{ '--step': step } as CSSProperties}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      data-moving={previous !== -1 || entrance === 'done' || undefined}
      data-hidden={entrance === 'waiting' || undefined}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={() => setIsFocused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={styles.slide}
          data-state={getState(index)}
          aria-hidden={index !== active}
        >
          {children(slide, { ...photo, 'data-photo-frame': '' } as typeof photo)}
        </div>
      ))}

      {aside}

      <div ref={controls} className={props.controlsClassName}>
        <SliderControls
          active={active}
          count={slides.length}
          item={item}
          isCountdown
          onMove={move}
        />
        {getName && (
          <SlideNames
            names={slides.map(getName)}
            active={active}
            onSelect={(index) => goTo(index, index > active ? 1 : -1)}
            onHold={setIsHovered}
          />
        )}
      </div>

      {/* Screen readers hear only the changes that the user made. */}
      <p className="visually-hidden" aria-live="polite">
        {isByUser && `${active + 1} of ${slides.length}: ${announce(slides[active]!)}`}
      </p>
    </div>
  );
}
