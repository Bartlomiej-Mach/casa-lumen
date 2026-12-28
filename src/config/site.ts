export const site = {
  name: 'Casa Lumen',
  tagline: 'A home full of light',
  description:
    'Casa Lumen is a Mediterranean residence of sunlit apartments built from local stone, a few steps from the sea.',
  conceptNote: 'Concept project, not a real residence',
  author: 'Bartłomiej Mach',
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Apartments', href: '/apartments' },
  { label: 'Contact', href: '/contact' },
] as const;

export const contact = {
  /** Not a real number: no Spanish area code starts with zeros. */
  phone: { label: '+34 (000) 123-456', href: 'tel:+34000123456' },
  office: 'Sales office',
  address: ['Camino de la Luz 8', 'Costa Lumen, Spain'],
  hours: 'Monday to Friday, 9:00–18:00',
} as const;
