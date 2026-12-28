import { useEffect, useRef, type CSSProperties } from 'react';
import type { AnnotationData } from '~/components/home/Hero/Hero.data';
import Button from '~/components/ui/Button/Button';
import Logo from '~/components/ui/Logo/Logo';
import { useMagnetic } from '~/hooks/useMagnetic';
import styles from './Annotation.module.scss';

interface Props extends AnnotationData {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const PHOTO_SIZE = 1920;
/** Mouse on a screen with the arch card. Matches the wide-frame mixin; elsewhere a tap opens a sheet. */
const HOVER_QUERY =
  '(hover: hover) and (pointer: fine) and (min-width: 64rem) and (min-aspect-ratio: 4/3)';
/** Time to cross the gap between the point and the card. */
const CLOSE_DELAY = 200;
const percent = (value: number) => `${(value / PHOTO_SIZE) * 100}%`;

export default function Annotation(props: Props) {
  const { id, title, text, point, compactPoint = point, side, isOpen, onOpen, onClose } = props;
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const closeTimer = useRef(0);
  const isHoverOpen = useRef(false);

  useMagnetic(trigger);
  // The card trails behind the point: a shorter way at less than half the speed.
  useMagnetic(card, { radius: 480, strength: 0.05, speed: 0.05, media: HOVER_QUERY });
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!isOpen) {
      isHoverOpen.current = false;
      return;
    }
    // Hovering must not move the keyboard focus, a click or Enter should.
    if (!isHoverOpen.current) card.current?.focus({ preventScroll: true });

    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onClose();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const hadFocus = root.current?.contains(document.activeElement);
      onClose();
      if (hadFocus) trigger.current?.focus({ preventScroll: true });
    };

    // The card stays with the hero: it goes away when the arch that ends the hero comes into view.
    const arch = document.querySelector('[data-cover]');
    const onScroll = () => {
      if (arch && arch.getBoundingClientRect().top < window.innerHeight - 1) onClose();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
    // The parent passes a new onClose on every render; only opening matters here.
  }, [isOpen]);

  const close = () => {
    onClose();
    trigger.current?.focus({ preventScroll: true });
  };

  const onPointerEnter = () => {
    if (!window.matchMedia(HOVER_QUERY).matches) return;
    window.clearTimeout(closeTimer.current);
    if (isOpen) return;
    isHoverOpen.current = true;
    onOpen();
  };

  const onPointerLeave = () => {
    if (!isHoverOpen.current) return;
    closeTimer.current = window.setTimeout(onClose, CLOSE_DELAY);
  };

  const onClick = () => {
    if (!isOpen) onOpen();
    // The mouse has already opened it by hovering, so a click must not close it.
    else if (!isHoverOpen.current) close();
  };

  const position = {
    '--x': percent(point[0]),
    '--y': percent(point[1]),
    '--compact-x': percent(compactPoint[0]),
    '--compact-y': percent(compactPoint[1]),
  } as CSSProperties;

  return (
    <div
      ref={root}
      className={styles.annotation}
      style={position}
      data-side={side}
      data-open={isOpen || undefined}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <button
        ref={trigger}
        type="button"
        className={styles.point}
        aria-label={title}
        aria-expanded={isOpen}
        aria-controls={`annotation-${id}`}
        onClick={onClick}
      />
      <div
        ref={card}
        id={`annotation-${id}`}
        className={styles.card}
        role="dialog"
        aria-labelledby={`annotation-${id}-title`}
        tabIndex={-1}
        data-theme="day"
      >
        <Logo />
        <h2 id={`annotation-${id}-title`} className="text-h3">
          {title}
        </h2>
        <p>{text}</p>
        <Button variant="text" className={styles.close} onClick={close}>
          Close
        </Button>
      </div>
    </div>
  );
}
