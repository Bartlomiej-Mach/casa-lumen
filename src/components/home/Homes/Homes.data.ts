export type HomeType = 'garden' | 'terrace' | 'penthouse';

export interface Home {
  /** Also the file name of its photo in assets/images/homes. */
  id: HomeType;
  title: string;
  bedrooms: string;
  area: string;
  text: string;
  link: string;
  alt: string;
}

export const homes: Home[] = [
  {
    id: 'garden',
    title: 'Garden apartment',
    bedrooms: '2–3',
    area: '96–134 m²',
    text: 'Ground-floor homes that open straight onto a private garden, with the pool a few steps away.',
    link: 'Explore garden homes',
    alt: 'White house with stone terraces above a lawn and lavender',
  },
  {
    id: 'terrace',
    title: 'Terrace apartment',
    bedrooms: '2–3',
    area: '108–142 m²',
    text: 'Middle-floor homes with a deep south-facing terrace, shaded by a pergola in summer.',
    link: 'Explore terrace homes',
    alt: 'Armchair and a stone table by a wall covered with bougainvillea',
  },
  {
    id: 'penthouse',
    title: 'Penthouse',
    bedrooms: '3',
    area: '158–186 m²',
    text: 'The top floor, with a roof terrace for long dinners and an open view of the sea.',
    link: 'Explore penthouses',
    alt: 'Roof terrace with a pergola, a long sofa and olive trees in pots',
  },
];
