export interface AnnotationData {
  id: string;
  title: string;
  text: string;
  /** Position on the square 1920 x 1920 photo. */
  point: [x: number, y: number];
  /** Used on narrow screens, where the sides of the photo are cropped away. */
  compactPoint?: [x: number, y: number];
  /** Where the card opens on wide screens. */
  side: 'left' | 'right';
}

/** Figma gives the points after an 840 px scroll, so 840 is added to each y. */
export const annotations: AnnotationData[] = [
  {
    id: 'terraces',
    title: 'Open terraces',
    text: 'Pergolas covered in bougainvillea give shade at noon and let the evening sun in.',
    point: [836, 410 + 840],
    side: 'left',
  },
  {
    id: 'pool',
    title: 'Shared pool',
    text: 'The pool sits in the middle of the garden, a few steps from every front door.',
    point: [960, 770 + 840],
    side: 'right',
  },
  {
    id: 'stone',
    title: 'Local stone',
    text: 'Hand-cut travertine keeps the terraces cool in summer and ages gently with the garden.',
    point: [1772, 487 + 840],
    compactPoint: [1080, 1400],
    side: 'left',
  },
];
