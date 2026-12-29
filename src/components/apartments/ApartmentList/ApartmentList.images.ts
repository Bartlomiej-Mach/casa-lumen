import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import house from '~/assets/images/architecture/house.webp';
import quiet from '~/assets/images/homes/penthouse.webp';
import evenings from '~/assets/images/homes/terrace.webp';
import flowers from '~/assets/images/residence/flowers-top.webp';
import { CARD_SIZES, getCard } from '~/components/apartments/ApartmentCard/ApartmentCard.images';
import { getImageSource, type ImageSource } from '~/utils/image';
import type { Story } from './ApartmentList.data';

/** In the order of the numbers. */
export async function getApartments() {
  const apartments = await getCollection('apartments');
  return Promise.all(apartments.sort((a, b) => a.id.localeCompare(b.id)).map(getCard));
}

export async function getListPhotos() {
  const getStory = (src: ImageMetadata) =>
    getImageSource([{ src, ratio: 1.45, widths: [360, 540, 800], sizes: CARD_SIZES }]);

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
