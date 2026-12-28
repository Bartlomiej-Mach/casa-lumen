export const site = {
  name: 'Casa Lumen',
  tagline: 'A home full of light',
  description:
    'Casa Lumen is a Mediterranean residence of sunlit apartments built from local stone, a few steps from the sea.',
  conceptNote: 'Concept project, not a real residence',
  author: 'Bartłomiej Mach',
} as const;

export const navigation = [
  { label: 'Residence', href: '/#residence' },
  { label: 'Location', href: '/#location' },
  { label: 'Contact', href: '/#contact' },
] as const;
