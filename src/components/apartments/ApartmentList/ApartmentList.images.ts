import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import house from '~/assets/images/architecture/house.webp';
import quiet from '~/assets/images/homes/penthouse.webp';
import evenings from '~/assets/images/homes/terrace.webp';
import flowers from '~/assets/images/residence/flowers-top.webp';
import { getImageSource, type ImageSource } from '~/utils/image';
import type { Story } from './ApartmentList.data';

const CARD = '(min-width: 1200px) 28vw, (min-width: 768px) 46vw, 92vw';

/** Everything a card needs, in the order of the numbers. */
export async function getApartments() {
  const apartments = await getCollection('apartments');

  return Promise.all(
    apartments
      .sort((a, b) => a.id.localeCompare(b.id))
      .map(
        async ({ id, data: { type, block, floor, bedrooms, area, outdoorArea, ready, plan } }) => ({
          id,
          type,
          block,
          floor,
          bedrooms,
          area,
          outdoorArea,
          ready,
          plan: await getImageSource([{ src: plan, widths: [360, 540, 800, 1080], sizes: CARD }]),
        }),
      ),
  );
}

export async function getListPhotos() {
  const getStory = (src: ImageMetadata) =>
    getImageSource([{ src, ratio: 1.45, widths: [360, 540, 800], sizes: CARD }]);

  const [branch, stone, outside, terrace] = await Promise.all([
    getImageSource([{ src: flowers, widths: [170, 260, 380, 704], sizes: 'max(150px, 20vw)' }]),
    getStory(house),
    getStory(evenings),
    getStory(quiet),
  ]);

  const photos: Record<Story['id'], ImageSource> = {
    stone,
    evenings: outside,
    quiet: terrace,
  };
  return { flowers: branch, stories: photos };
}
