import type { ImageMetadata } from 'astro';
import day from '~/assets/images/garden/day.webp';
import night from '~/assets/images/garden/night.webp';
import { getImageSource } from '~/utils/image';

// Upright screens get the right part of the photo: the end of the house, the palms and the pool.
const getSource = (src: ImageMetadata) =>
  getImageSource([
    {
      src,
      media: '(max-aspect-ratio: 3/4)',
      ratio: 1.3,
      position: 'right',
      widths: [560, 720, 900, 1100],
      sizes: '92vh',
    },
    { src, widths: [1080, 1440, 1920], sizes: 'max(100vw, 161vh)' },
  ]);

export async function getGardenImages() {
  const [daySource, nightSource] = await Promise.all([getSource(day), getSource(night)]);
  return { day: daySource, night: nightSource };
}
