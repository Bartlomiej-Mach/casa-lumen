import flowersBottom from '~/assets/images/residence/flowers-bottom.webp';
import flowersTop from '~/assets/images/residence/flowers-top.webp';
import terrace from '~/assets/images/residence/terrace.webp';
import { getImageSource } from '~/utils/image';

export async function getResidenceImages() {
  const [photo, hanging, standing] = await Promise.all([
    // The photo is 1.19 times wider than its frame, so that it can drift inside it.
    getImageSource([
      {
        src: terrace,
        widths: [440, 700, 1065],
        sizes: '(min-width: 1024px) and (min-aspect-ratio: 4/3) 84vh, min(108vw, 107vh, 905px)',
      },
    ]),
    getImageSource([{ src: flowersTop, widths: [240, 420, 704], sizes: 'max(170px, 20vw)' }]),
    getImageSource([
      {
        src: flowersBottom,
        widths: [300, 600, 900, 1150],
        sizes: '(min-width: 1024px) 69vh, (min-width: 768px) 480px, 300px',
      },
    ]),
  ]);
  return { photo, flowers: { hanging, standing } };
}
