import { getFolderSources, getImageSource } from '~/utils/image';

export const getReasonImages = () =>
  getFolderSources(import.meta.glob('~/assets/images/reasons/*.webp', { eager: true }), (src) =>
    getImageSource([
      {
        src,
        ratio: 9 / 16,
        widths: [480, 712, 1080, 1424],
        sizes: '(min-width: 1920px) 712px, (min-width: 768px) 40vw, 90vw',
      },
    ]),
  );
