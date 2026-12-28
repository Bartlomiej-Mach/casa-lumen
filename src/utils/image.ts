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

/** Build-time only, for `*.images.ts` files and .astro pages: prepares optimised files as the `src` of <Image>. */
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

/**
 * Prepares every photo of a folder, given by `import.meta.glob` with `eager`.
 * The key of a photo is its file name, which is the id of its slide.
 */
export async function getFolderSources(
  photos: Record<string, { default: ImageMetadata }>,
  getSource: (src: ImageMetadata, id: string) => Promise<ImageSource>,
): Promise<Record<string, ImageSource>> {
  const entries = await Promise.all(
    Object.entries(photos).map(async ([path, photo]) => {
      const id = path.split('/').at(-1)!.split('.')[0]!;
      return [id, await getSource(photo.default, id)] as const;
    }),
  );
  return Object.fromEntries(entries);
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
