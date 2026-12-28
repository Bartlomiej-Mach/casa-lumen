import type { ImageMetadata } from 'astro';
import day from '~/assets/images/hero/day.webp';
import night from '~/assets/images/hero/night.webp';
import { getImageSource } from '~/utils/image';

// Phones get a 9:16 cut from the middle of the photo, so they do not download the cropped sides.
const getSource = (src: ImageMetadata) =>
  getImageSource([
    {
      src,
      media: '(max-aspect-ratio: 9/16)',
      ratio: 16 / 9,
      widths: [540, 720, 900, 1080],
      sizes: '71vh',
    },
    {
      src,
      widths: [828, 1280, 1600, 1920],
      sizes: '(max-aspect-ratio: 4/3) max(100vw, 125vh), max(100vw, 150vh)',
    },
  ]);

export async function getHeroImages() {
  const [daySource, nightSource] = await Promise.all([getSource(day), getSource(night)]);
  return { day: daySource, night: nightSource };
}
