import { site } from '../config/site'
import { projects } from '../content/projects'
import { services } from '../content/services'

const pages = {
  '/': ['Mirellix | Digital agency for websites, brands and products', site.description, 'Home'],
  '/work': ['Work: website, brand and UI/UX concept projects | Mirellix', 'Explore Mirellix concept and internal projects in website design, brand identity and product design.', 'Work'],
  '/services': ['Digital agency services: web, brand, UI/UX | Mirellix', 'Website design and development, brand identity, UI/UX design, digital strategy and content from Mirellix.', 'Services'],
  '/approach': ['Our approach: understand, strategise, create, deliver | Mirellix', 'How Mirellix runs a digital project, from understanding the business to launch and support.', 'Approach'],
  '/about': ['About Mirellix, a founder-led digital studio', 'Meet Mirellix, a digital studio based in Nigeria that combines research, creativity and technology.', 'About'],
  '/contact': ['Start a project: contact Mirellix', 'Send Mirellix a project enquiry for a website, brand identity, product design or digital strategy.', 'Contact'],
  '/privacy': ['Privacy policy | Mirellix', 'How Mirellix handles the information you send through this website.', 'Privacy policy'],
}
export const routes = [...Object.keys(pages), ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/work/${p.slug}`)]

export function getMeta(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  let title, description, name, parent, extra, image = '/og.jpg'
  const s = services.find((x) => `/services/${x.slug}` === clean)
  const p = projects.find((x) => `/work/${x.slug}` === clean)
  if (pages[clean]) [title, description, name] = pages[clean]
  else if (s) { title = `${s.seoTitle} | Mirellix`; description = s.line; name = s.short; parent = ['Services', '/services']; extra = { '@type': 'Service', name: s.title, description: s.line, provider: { '@id': `${site.url}/#org` } } }
  else if (p) { title = `${p.name}: ${p.categories.join(' and ').toLowerCase()} ${p.kind.toLowerCase()} project | Mirellix`; description = p.summary; name = p.name; parent = ['Work', '/work']; image = `/img/work/${p.key}-1-1600.webp`; extra = { '@type': 'CreativeWork', name: p.name, description: p.summary, dateCreated: String(p.year), creator: { '@id': `${site.url}/#org` }, ...(p.kind === 'Concept' && { creativeWorkStatus: 'Concept' }), image: `${site.url}${image}` } }
  else return { title: 'Page not found | Mirellix', description: 'This page does not exist.', noindex: true }

  const url = `${site.url}${clean === '/' ? '/' : `${clean}/`}`
  const crumbs = [['Home', '/'], ...(parent ? [parent] : []), ...(clean === '/' ? [] : [[name, clean]])]
  const graph = [
    { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/favicon.svg`, description: site.description, ...(site.email && { email: site.email }), ...(site.socials.some((x) => x.url) && { sameAs: site.socials.filter((x) => x.url).map((x) => x.url) }) },
    { '@type': 'WebSite', '@id': `${site.url}/#site`, url: `${site.url}/`, name: site.name, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description, isPartOf: { '@id': `${site.url}/#site` } },
    ...(crumbs.length > 1 ? [{ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, to], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${site.url}${to === '/' ? '/' : `${to}/`}` })) }] : []),
    ...(extra ? [extra] : []),
  ]
  return { title, description, url, image: `${site.url}${image}`, jsonLd: { '@context': 'https://schema.org', '@graph': graph } }
}
