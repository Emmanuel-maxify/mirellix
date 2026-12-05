// All business details live here (or in .env). Nothing is invented: empty means "not supplied yet".
const env = import.meta.env

export const site = {
  name: 'Mirellix',
  url: (env.VITE_SITE_URL || 'https://www.example.com').replace(/\/$/, ''),
  tagline: 'Look as good as you are.',
  description:
    'Mirellix is a digital agency that designs and builds websites, brand identities and digital products that reflect the real quality of a business.',
  base: 'Nigeria',
  email: env.VITE_CONTACT_EMAIL || '',
  whatsapp: env.VITE_WHATSAPP || '',
  bookingUrl: env.VITE_BOOKING_URL || '',
  formEndpoint: env.VITE_FORM_ENDPOINT || '',
  formAccessKey: env.VITE_FORM_ACCESS_KEY || '',
  socials: [
    { label: 'Instagram', url: env.VITE_INSTAGRAM || '' },
    { label: 'LinkedIn', url: env.VITE_LINKEDIN || '' },
    { label: 'X', url: env.VITE_X || '' },
  ],
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Approach', to: '/approach' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]
