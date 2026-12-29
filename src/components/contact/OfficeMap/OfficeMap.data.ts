interface Place {
  name: string;
  /** The dot, in pixels of the drawing, 1920 x 1080. */
  x: number;
  y: number;
  /** On smaller laptops the card of the office would cover the name, so it is left out. */
  isByOffice?: boolean;
}

export const places: Place[] = [
  { name: 'Old olive grove', x: 747, y: 181 },
  { name: 'Market square', x: 1210, y: 451, isByOffice: true },
  { name: 'Fishing harbour', x: 305, y: 769 },
  { name: 'Lumen lighthouse', x: 1282, y: 877 },
];

export const street = 'Camino de la Luz';
export const bay = 'Quiet Bay';
