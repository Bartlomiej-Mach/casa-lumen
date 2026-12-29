import type { CollectionEntry } from 'astro:content';
import { getImageSource } from '~/utils/image';
import type { Apartment } from './ApartmentCard';

export const CARD_SIZES = '(min-width: 1200px) 28vw, (min-width: 768px) 46vw, 92vw';

/** Everything a card needs. */
export async function getCard({ id, data }: CollectionEntry<'apartments'>): Promise<Apartment> {
  const { type, block, floor, bedrooms, area, outdoorArea, ready } = data;
  const plan = await getImageSource([
    { src: data.plan, widths: [360, 540, 800, 1080], sizes: CARD_SIZES },
  ]);
  return { id, type, block, floor, bedrooms, area, outdoorArea, ready, plan };
}
