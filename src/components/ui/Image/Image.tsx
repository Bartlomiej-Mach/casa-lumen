import type { ComponentPropsWithoutRef } from 'react';
import Placeholder from '~/components/ui/Placeholder/Placeholder';
import type { ImageSource } from '~/utils/image';

interface Props extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'width' | 'height'> {
  /** From getImageSource(), or a plain URL. Without it a labelled placeholder is shown. */
  src?: ImageSource | string | undefined;
  /** Empty string for decorative images. */
  alt: string;
  /** Needed for a plain URL and for the placeholder; optimised images know their own size. */
  width?: number;
  height?: number;
  /** For the main image of the first screen: loads at once, with high priority. */
  priority?: boolean;
}

export default function Image(props: Props) {
  const { src, alt, width = 1600, height = 900, priority = false, ...rest } = props;

  if (!src) return <Placeholder label={alt} width={width} height={height} />;

  const isOptimised = typeof src !== 'string';
  const image = (
    <img
      {...rest}
      alt={alt}
      width={isOptimised ? src.width : width}
      height={isOptimised ? src.height : height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      src={isOptimised ? src.src : src}
    />
  );

  if (!isOptimised) return image;

  return (
    <picture>
      {src.sources.map((source) => (
        <source key={`${source.media}${source.type}`} {...source} />
      ))}
      {image}
    </picture>
  );
}
