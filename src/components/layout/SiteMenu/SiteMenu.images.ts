import house from '~/assets/images/architecture/house.webp';
import { getImageSource } from '~/utils/image';

/** Only the wide layout shows it. */
export const getMenuPhoto = () =>
  getImageSource([
    {
      src: house,
      ratio: 1.375,
      widths: [480, 640, 960, 1280],
      sizes: '34vw',
    },
  ]);
