import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

interface Variant {
  src: ImageMetadata;
  widths: number[];
  sizes: string;
  /** Media query for art direction. Variants with one go before the default. */
  media?: string;
  /** Height divided by width. Set it to crop. */
  ratio?: number;
  /** Which part to keep when cropping. */
  position?: 'left' | 'center' | 'right';
}

export interface ImageSource {
  src: string;
  width: number;
  height: number;
  sources: { type: string; srcSet: string; sizes: string; media?: string }[];
}

/** Build-time only, for .astro pages: prepares optimised files as the `src` of <Image>. */
export async function getImageSource(variants: Variant[]): Promise<ImageSource> {
  const fallback = variants.at(-1);
  if (!fallback) throw new Error('getImageSource needs at least one variant');

  const sources = await Promise.all(
    variants.flatMap((variant) =>
      (['avif', 'webp'] as const).map(async (format) => ({
        type: `image/${format}`,
        srcSet: await getSrcSet(variant, format),
        sizes: variant.sizes,
        ...(variant.media && { media: variant.media }),
      })),
    ),
  );

  const { width, height } = fallback.src;
  const image = await getImage({ src: fallback.src, width: 1280, format: 'webp', layout: 'none' });

  return { src: image.src, width, height, sources };
}

async function getSrcSet(
  { src, widths, ratio, position = 'center' }: Variant,
  format: 'avif' | 'webp',
) {
  const candidates = await Promise.all(
    widths.map(async (width) => {
      const image = await getImage({
        src,
        width,
        format,
        layout: 'none',
        ...(ratio && { height: Math.round(width * ratio), fit: 'cover', position }),
      });
      return `${image.src} ${width}w`;
    }),
  );
  return candidates.join(', ');
}
