import type { Place } from '~/components/ui/RouteMap/RouteMap';

export const intro = {
  label: 'The residence',
  title: 'Eight homes on a quiet hill, built around one garden and one pool',
  text: 'Thick stone walls, deep terraces and old olive trees keep the days cool and the evenings long.',
};

export const coast = {
  /** Three lines, each moves on its own. */
  title: ['Above', 'the quiet', 'coast'],
  photoAlt: 'Terrace with a sofa, a wooden table and olive trees under a pergola, the sea behind',
  subtitle: 'Between the old town and the sea',
  text: 'Beaches, markets and the marina are minutes away. Up here you hear the garden, the water and not much else.',
  link: 'View apartments',
};

/** Points from Figma, in px from the start of the line and from its highest place. */
export const route = {
  title: ['Everything close,', 'nothing loud'],
  width: 1560,
  height: 150,
  start: [0, 150],
  end: [1560, 110],
  places: [
    { name: 'Airport', time: '35 min', point: [99, 110] },
    { name: 'Golf course', time: '15 min', point: [369, 39] },
    { name: 'Old town', time: '8 min', point: [639, 80] },
    { name: 'Casa Lumen', point: [909, 0] },
    { name: 'Beach', time: '5 min', point: [1179, 50] },
    { name: 'Marina', time: '12 min', point: [1449, 120] },
  ] satisfies Place[],
} as const;
