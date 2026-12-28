export type ReasonId = 'sun' | 'stone' | 'neighbours';

export interface Reason {
  /** Also the file name of its photo in assets/images/reasons. */
  id: ReasonId;
  title: string;
  text: string;
  alt: string;
}

export const reasons: Reason[] = [
  {
    id: 'sun',
    title: 'Built around the sun',
    text: 'Every living room and terrace faces south, so daylight follows you from breakfast to the last swim of the evening.',
    alt: 'Armchair by a stone wall with bougainvillea, in low golden sun',
  },
  {
    id: 'stone',
    title: 'Made of local stone',
    text: 'The walls come from a quarry nearby. They hold the cool of the night and turn gold in the last hour of the day.',
    alt: 'White houses with stone terraces and wooden pergolas above a lavender garden',
  },
  {
    id: 'neighbours',
    title: 'Only a few neighbours',
    text: 'A handful of homes share one garden and one pool, so there is always a quiet place to sit.',
    alt: 'Empty terrace with a long sofa and a view of the sea',
  },
];
