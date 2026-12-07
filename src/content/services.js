export const services = [
  {
    slug: 'website-design-development', art: 's-web', title: 'Website design and development', short: 'Websites',
    line: 'Business sites, landing pages and web platforms that say what you do in the first screen and make the next step obvious.',
    seoTitle: 'Website design and development services',
    includes: ['Business and corporate websites', 'Landing pages', 'Web platforms and booking tools', 'Content structure and on-page SEO', 'Responsive, accessible build', 'Launch and handover'],
    goodFor: 'You are launching, or the site you have no longer matches the business you run.',
    needs: ['What the business does and who it serves', 'The one action you most want visitors to take', 'Existing content, brand files and hosting details'],
    related: 'honeycrumb-website',
  },
  {
    slug: 'brand-identity-design', art: 's-brand', title: 'Brand identity and creative design', short: 'Brand identity',
    line: 'Logos, colour and type systems, and the guidelines that keep a brand recognisable on a sign, a social post and a screen.',
    seoTitle: 'Brand identity design services',
    includes: ['Logo and wordmark', 'Colour and typography system', 'Brand guidelines', 'Marketing materials', 'Packaging concepts', 'Social media templates'],
    goodFor: 'You are defining your look for the first time, or it has drifted into several slightly different versions.',
    needs: ['What you offer and what makes it different', 'Where the brand will appear', 'Anything you want to keep'],
    related: 'ara-atelier-website',
  },
  {
    slug: 'ui-ux-design', art: 's-uiux', title: 'UI/UX design', short: 'UI/UX design',
    line: 'Flows, wireframes, interfaces and prototypes for products people can use without a manual, tested with the people who will use them.',
    seoTitle: 'UI/UX design services',
    includes: ['User research', 'User flows and wireframes', 'Interface design', 'Clickable prototypes', 'Usability testing', 'Design system'],
    goodFor: 'You are planning an app or platform, or people struggle with the one you already have.',
    needs: ['The main tasks users must complete', 'Access to a few real or likely users', 'Technical constraints you already know'],
    related: 'kole-architects-website',
  },
]
export const getService = (slug) => services.find((s) => s.slug === slug)
