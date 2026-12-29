import type { CollectionEntry } from 'astro:content';
import { getImageSource } from '~/utils/image';

const SIZES = '(min-width: 1024px) 54vw, 80vw';

type Data = CollectionEntry<'apartments'>['data'];

export async function getShowcaseImages({ plan, photos }: Pick<Data, 'plan' | 'photos'>) {
  const [planSource, ...photoSources] = await Promise.all([
    getImageSource([{ src: plan, widths: [360, 720, 1080, 1670], sizes: SIZES }]),
    ...photos.map(({ src }) => {
      // Square, and never larger than the photo itself.
      const side = Math.min(src.width, src.height);
      const widths = [...[360, 540, 720, 1080, 1600].filter((width) => width < side), side];
      return getImageSource([{ src, ratio: 1, widths, sizes: SIZES }]);
    }),
  ]);

  return {
    plan: planSource,
    photos: photos.map(({ alt }, index) => ({ alt, src: photoSources[index]! })),
  };
}
