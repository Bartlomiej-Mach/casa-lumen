/** In the order of the filter. */
export const apartmentTypes = ['basement', 'garden', 'terrace', 'penthouse'] as const;

export type ApartmentType = (typeof apartmentTypes)[number];

export const typeLabels: Record<ApartmentType, string> = {
  basement: 'Ground floor + basement',
  garden: 'Garden apartment',
  terrace: 'Terrace apartment',
  penthouse: 'Penthouse',
};

/** Homes on the ground floor have a garden, the ones above a terrace. */
export const getOutdoorName = (floor: number) => (floor === 0 ? 'garden' : 'terrace');
