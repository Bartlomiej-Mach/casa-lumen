import { getCollection, type CollectionEntry } from 'astro:content';
import { getCard } from '~/components/apartments/ApartmentCard/ApartmentCard.images';

type Entry = CollectionEntry<'apartments'>;

const COUNT = 4;

/** The same type first, then the ones closest in bedrooms and size. Some types have only three others. */
export async function getSimilarApartments(current: Entry) {
  const getDifference = ({ data }: Entry) =>
    (data.type === current.data.type ? 0 : 1000) +
    Math.abs(data.bedrooms - current.data.bedrooms) * 100 +
    Math.abs(data.area - current.data.area);

  const others = (await getCollection('apartments')).filter(({ id }) => id !== current.id);
  others.sort((a, b) => getDifference(a) - getDifference(b) || a.id.localeCompare(b.id));
  return Promise.all(others.slice(0, COUNT).map(getCard));
}
