export const site = {
  name: 'Casa Lumen',
  tagline: 'A home full of light',
  /** Title of the home page in search results and link previews. */
  headline: 'Mediterranean apartments by the sea',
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
  whatsapp: { label: 'WhatsApp', href: 'https://wa.me/34000123456' },
  email: 'hello@casalumen.example',
  office: 'Sales office',
  address: ['Camino de la Luz 8', 'Costa Lumen, Spain'],
  hours: 'Daily 09:00 – 19:00',
  /** The residence is not real, so these open the front pages of the services. */
  socials: [
    { label: 'In', name: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Fb', name: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Ig', name: 'Instagram', href: 'https://www.instagram.com/' },
  ],
} as const;
