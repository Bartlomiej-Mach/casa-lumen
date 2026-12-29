import type { ComponentPropsWithoutRef } from 'react';
import Placeholder from '~/components/ui/Placeholder/Placeholder';
import type { ImageSource } from '~/utils/image';

interface Props extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'width' | 'height'> {
  /** From getImageSource(). Without it a labelled placeholder is shown. */
  src?: ImageSource | undefined;
  /** Empty string for decorative images. */
  alt: string;
  /** Proportions of the placeholder; a photo knows its own size. */
  width?: number;
  height?: number;
  /** For the main image of the first screen: loads at once, with high priority. */
  priority?: boolean;
}

export default function Image(props: Props) {
  const { src, alt, width = 1600, height = 900, priority = false, ...rest } = props;

  if (!src) return <Placeholder label={alt} width={width} height={height} />;

  return (
    <picture>
      {src.sources.map((source) => (
        <source key={`${source.media}${source.type}`} {...source} />
      ))}
      <img
        {...rest}
        alt={alt}
        width={src.width}
        height={src.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        src={src.src}
      />
    </picture>
  );
}
