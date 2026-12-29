const euro = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => euro.format(value);

export const formatArea = (value: number) => `${value} m²`;

const floors = ['Ground', '1st', '2nd', '3rd'];

/** 0 -> Ground floor, 1 -> 1st floor */
export const formatFloor = (floor: number) => `${floors[floor] ?? `${floor}th`} floor`;
