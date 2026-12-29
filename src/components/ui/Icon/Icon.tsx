interface Props {
  /** import name from '~/assets/icons/name.svg?no-inline' */
  src: string;
  /** Leave out when the icon is decorative or sits next to its own text. */
  alt?: string;
  width?: number | string;
  height?: number | string;
  /** For a file with several drawings: the id of one <symbol>. */
  part?: string;
  className?: string | undefined;
}

/**
 * Shows an SVG file that keeps currentColor and our CSS variables, which <img> cannot do.
 * The file needs id="icon" and a viewBox on its <svg> element, or on each <symbol>.
 */
export default function Icon({
  src,
  alt,
  width = 24,
  height = width,
  part = 'icon',
  className,
}: Props) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
    >
      <use href={`${src}#${part}`} />
    </svg>
  );
}
