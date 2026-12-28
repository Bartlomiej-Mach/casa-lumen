import house from '~/assets/images/architecture/house.webp';
import flowers from '~/assets/images/residence/flowers-top.webp';
import { getImageSource } from '~/utils/image';

export async function getArchitectureImages() {
  const [photo, branch] = await Promise.all([
    getImageSource([
      // Upright screens get the middle: the pillar with flowers and the arched window.
      {
        src: house,
        media: '(max-aspect-ratio: 3/4)',
        ratio: 1.7,
        widths: [480, 720, 960, 1270],
        sizes: 'max(100vw, 68vh)',
      },
      {
        src: house,
        widths: [1080, 1440, 1920, 2400, 2880],
        sizes: '(min-width: 1024px) and (min-aspect-ratio: 4/3) 150vw, max(100vw, 267vh)',
      },
    ]),
    getImageSource([
      {
        src: flowers,
        widths: [420, 704],
        sizes: '(min-width: 1024px) and (min-aspect-ratio: 4/3) 51vw, 420px',
      },
    ]),
  ]);
  return { photo, flowers: branch };
}
