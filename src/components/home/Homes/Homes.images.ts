import { getFolderSources, getImageSource } from '~/utils/image';

export const getHomeImages = () =>
  getFolderSources(import.meta.glob('~/assets/images/homes/*.webp', { eager: true }), (src) =>
    getImageSource([
      {
        src,
        widths: [360, 530, 720, 818],
        sizes: '(min-width: 1024px) and (min-aspect-ratio: 4/3) min(28vw, 50vh), min(90vw, 45vh)',
      },
    ]),
  );
