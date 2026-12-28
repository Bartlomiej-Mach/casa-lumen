export type AmenityId = 'privacy' | 'pool' | 'parking' | 'spa' | 'gardens';

export interface Amenity {
  /** Also the file name of its photo in assets/images/amenities. */
  id: AmenityId;
  name: string;
  text: string;
  alt: string;
}

export const amenities: Amenity[] = [
  {
    id: 'privacy',
    name: 'Privacy',
    text: 'One gate, eight front doors. Every home has its own path through the garden.',
    alt: 'The residence at dusk, with lit windows around the pool',
  },
  {
    id: 'pool',
    name: 'Swimming pool',
    text: 'A long saltwater pool, warm from April and lit until the last swimmer leaves.',
    alt: 'Long pool in front of the stone terraces',
  },
  {
    id: 'parking',
    name: 'Parking',
    text: 'Two shaded spaces per home, each ready for an electric car charger.',
    alt: 'Car parked in the shade behind flowering oleander',
  },
  {
    id: 'spa',
    name: 'Spa and gym',
    text: 'A stone hammam, a cedar sauna and a small gym that opens onto the garden.',
    alt: 'Hammam with curved stone benches in warm light',
  },
  {
    id: 'gardens',
    name: 'Gardens',
    text: 'Olive, lavender and bougainvillea, planted to need little water and give plenty of shade.',
    alt: 'Garden with lavender, olive trees and pergolas covered with bougainvillea',
  },
];
