import type { SelectOption } from '~/components/ui/Select/Select';
import { apartmentTypes, typeLabels, type ApartmentType } from '~/config/apartments';

interface Home {
  id: string;
  type: ApartmentType;
  bedrooms: number;
  area: number;
  floor: number;
}

const sorts = {
  relevant: { label: 'Relevant', compare: (a: Home, b: Home) => a.id.localeCompare(b.id) },
  largest: { label: 'Largest first', compare: (a: Home, b: Home) => b.area - a.area },
  smallest: { label: 'Smallest first', compare: (a: Home, b: Home) => a.area - b.area },
  highest: { label: 'Highest floor', compare: (a: Home, b: Home) => b.floor - a.floor },
};

type Sort = keyof typeof sorts;

export interface Filters {
  type: ApartmentType | 'all';
  /** A number, kept as text like in the address. */
  bedrooms: string;
  sort: Sort;
}

export const noFilters: Filters = { type: 'all', bedrooms: 'all', sort: 'relevant' };

export const isNarrowed = ({ type, bedrooms }: Filters) => type !== 'all' || bedrooms !== 'all';

export const isChanged = (filters: Filters) => isNarrowed(filters) || filters.sort !== 'relevant';

const matches = (home: Home, { type, bedrooms }: Filters) =>
  (type === 'all' || home.type === type) &&
  (bedrooms === 'all' || home.bedrooms === Number(bedrooms));

/** Homes that sort the same stay in the order of their numbers. */
export const applyFilters = <Item extends Home>(homes: Item[], filters: Filters) =>
  homes
    .filter((home) => matches(home, filters))
    .sort((a, b) => sorts[filters.sort].compare(a, b) || sorts.relevant.compare(a, b));

/** Options that would leave the list empty together with the other filter are switched off. */
export function getOptions(homes: Home[], filters: Filters) {
  const isEmpty = (change: Partial<Filters>) =>
    !homes.some((home) => matches(home, { ...filters, ...change }));

  const bedrooms = [...new Set(homes.map((home) => home.bedrooms))].sort((a, b) => a - b);

  return {
    type: [
      { value: 'all', label: 'All' },
      ...apartmentTypes.map((type) => ({
        value: type,
        label: typeLabels[type],
        isDisabled: isEmpty({ type }),
      })),
    ] satisfies SelectOption<Filters['type']>[],
    bedrooms: [
      { value: 'all', label: 'All' },
      ...bedrooms.map((count) => ({
        value: String(count),
        label: `${count} bedrooms`,
        isDisabled: isEmpty({ bedrooms: String(count) }),
      })),
    ],
    sort: Object.entries(sorts).map(([value, { label }]) => ({ value: value as Sort, label })),
  };
}

/** The filters live in the address, so a filtered list can be shared and survives the Back button. */
export function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const type = params.get('type') as ApartmentType;
  const bedrooms = params.get('bedrooms') ?? '';
  const sort = params.get('sort') ?? '';

  return {
    type: apartmentTypes.includes(type) ? type : 'all',
    bedrooms: /^[1-9]$/.test(bedrooms) ? bedrooms : 'all',
    sort: Object.hasOwn(sorts, sort) ? (sort as Sort) : 'relevant',
  };
}

export function writeFilters(filters: Filters) {
  const params = new URLSearchParams();
  for (const key of ['type', 'bedrooms', 'sort'] as const) {
    if (filters[key] !== noFilters[key]) params.set(key, filters[key]);
  }
  return params.size ? `?${params}` : '';
}
