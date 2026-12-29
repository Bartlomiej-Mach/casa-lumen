export interface Story {
  /** Also the key of its photo in ApartmentList.images.ts. */
  id: 'stone' | 'evenings' | 'quiet';
  title: string;
  text: string;
  /** Place in the full list, counted from 0. */
  position: number;
}

export const stories: Story[] = [
  {
    id: 'stone',
    title: 'Cut from local stone',
    text: 'Thick limestone walls keep every room cool in August and warm in January.',
    position: 5,
  },
  {
    id: 'evenings',
    title: 'Evenings outside',
    text: 'Every home opens onto a garden or a terrace, with room for a long table.',
    position: 9,
  },
  {
    id: 'quiet',
    title: 'Quiet by design',
    text: 'Twenty-one homes behind one gate, with gardens wide enough to keep things peaceful.',
    position: 19,
  },
];
