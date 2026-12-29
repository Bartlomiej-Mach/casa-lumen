import { useId, useRef, useState, type KeyboardEvent } from 'react';
import chevron from '~/assets/icons/chevron-right.svg?no-inline';
import Icon from '~/components/ui/Icon/Icon';
import { cx } from '~/utils/cx';
import styles from './Select.module.scss';

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
  isDisabled?: boolean;
}

interface Props<Value extends string> {
  label: string;
  options: SelectOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  className?: string | undefined;
}

/**
 * Drop-down list with its label in front. The focus stays on the button, which tells screen readers
 * the highlighted option. Keys: arrows, Home, End, Enter, Space, Escape and the first letter.
 */
export default function Select<Value extends string>(props: Props<Value>) {
  const { label, options, value, onChange, className } = props;
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selected = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );

  const open = () => {
    setActive(selected);
    setIsOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.isDisabled) return;
    setIsOpen(false);
    if (option.value !== value) onChange(option.value);
  };

  /** The nearest option that can be chosen, starting from `index` and going one way. */
  const moveTo = (index: number, step: 1 | -1) => {
    for (let next = index; options[next]; next += step) {
      if (!options[next]!.isDisabled) return setActive(next);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    const isLetter = key.length === 1 && /\S/.test(key) && !event.ctrlKey && !event.metaKey;

    if (!isOpen) {
      // Enter and Space already click the button.
      if (key !== 'ArrowDown' && key !== 'ArrowUp') return;
      open();
    } else if (key === 'ArrowDown') moveTo(active + 1, 1);
    else if (key === 'ArrowUp') moveTo(active - 1, -1);
    else if (key === 'Home') moveTo(0, 1);
    else if (key === 'End') moveTo(options.length - 1, -1);
    else if (key === 'Enter' || key === ' ') choose(active);
    else if (key === 'Escape') setIsOpen(false);
    else if (isLetter) {
      const index = options.findIndex(
        (option) => !option.isDisabled && option.label.toLowerCase().startsWith(key.toLowerCase()),
      );
      if (index >= 0) setActive(index);
    } else return;

    event.preventDefault();
  };

  return (
    <div className={cx(styles.select, className)} data-open={isOpen}>
      <button
        ref={button}
        type="button"
        role="combobox"
        className={styles.button}
        aria-labelledby={`${id}-label`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={isOpen ? `${id}-${active}` : undefined}
        onClick={() => {
          // Safari does not focus a button on click, and leaving it is what closes the list.
          button.current?.focus();
          if (isOpen) setIsOpen(false);
          else open();
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setIsOpen(false)}
      >
        <span id={`${id}-label`}>{label}</span>
        <span className={styles.value}>{options[selected]?.label}</span>
        <Icon src={chevron} width={18} className={styles.chevron} />
      </button>
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className={styles.list}
        // Keeps the focus on the button.
        onPointerDown={(event) => event.preventDefault()}
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${id}-${index}`}
            role="option"
            className={styles.option}
            aria-selected={index === selected}
            aria-disabled={option.isDisabled || undefined}
            data-active={index === active}
            onPointerMove={() => !option.isDisabled && setActive(index)}
            onClick={() => choose(index)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
