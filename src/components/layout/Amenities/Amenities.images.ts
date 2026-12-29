import { getFolderSources, getImageSource } from '~/utils/image';

// As wide as the screen. Phones get a square cut, of the pool its right end.
export const getAmenityImages = () =>
  getFolderSources(
    import.meta.glob('~/assets/images/amenities/*.webp', { eager: true }),
    (src, id) =>
      getImageSource([
        {
          src,
          media: '(max-width: 480px)',
          ratio: 1,
          position: id === 'pool' ? 'right' : 'center',
          widths: [480, 760, 1080],
          sizes: '430px',
        },
        {
          src,
          widths: [1080, 1440, 1920],
          sizes: '(min-width: 1024px) and (min-aspect-ratio: 4/3) max(100vw, 178vh), 1460px',
        },
      ]),
  );
