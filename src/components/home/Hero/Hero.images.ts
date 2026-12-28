import type { ImageMetadata } from 'astro';
import day from '~/assets/images/hero/day.webp';
import night from '~/assets/images/hero/night.webp';
import { getImageSource } from '~/utils/image';

// Phones get a 9:16 cut from the middle of the photo, so they do not download the cropped sides.
// Chosen by width: the browser toolbar changes the ratio of the screen, which would swap the photo
// during the scroll. The photo is at least 800 px high there, so the cut is at least 450 px wide.
const getSource = (src: ImageMetadata) =>
  getImageSource([
    {
      src,
      media: '(max-width: 450px)',
      ratio: 16 / 9,
      widths: [540, 720, 900, 1080],
      sizes: 'max(450px, 62vh)',
    },
    {
      src,
      widths: [828, 1280, 1600, 1920],
      sizes:
        '(min-width: 1024px) and (min-aspect-ratio: 4/3) max(100vw, 150vh), (min-width: 768px) and (orientation: portrait) 180vw, max(100vw, 110vh, 800px)',
    },
  ]);

export async function getHeroImages() {
  const [daySource, nightSource] = await Promise.all([getSource(day), getSource(night)]);
  return { day: daySource, night: nightSource };
}
