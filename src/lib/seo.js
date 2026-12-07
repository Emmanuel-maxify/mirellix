import { site } from '../config/site'
import { projects } from '../content/projects'
import { services } from '../content/services'

const pages = {
  '/': ['Mirellix - Web design and branding studio in Nigeria', 'Mirellix designs and builds websites, brand identities and digital products that show the real quality of your business. Start a project today.', 'Home'],
  '/work': ['Work - Mirellix projects', 'Five live projects you can open and inspect. See the thinking behind our websites, brands and product designs.', 'Work'],
  '/services': ['Services - Websites, branding and UI/UX | Mirellix', 'Website design and development, brand identity and UI/UX design. Pick one service or several.', 'Services'],
  '/approach': ['How we work - Mirellix', 'Four clear stages: understand, strategise, create, deliver. Each ends with something you can read, click or use.', 'Approach'],
  '/about': ['About Mirellix - A design and build studio in Nigeria', 'Meet Emmanuel, founder of Mirellix, and see why the studio is built on plain talk, careful craft and honest presentation.', 'About'],
  '/contact': ['Contact Mirellix - Start your project', 'Tell us what you’re building. We reply within one working day. Email mirellix5@gmail.com.', 'Contact'],
  '/privacy': ['Privacy policy | Mirellix', 'How Mirellix handles the information you send through this website.', 'Privacy policy'],
}
export const routes = [...Object.keys(pages), ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/work/${p.slug}`)]

export function getMeta(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  let title, description, name, parent, extra, image = '/og.jpg'
  const s = services.find((x) => `/services/${x.slug}` === clean)
  const p = projects.find((x) => `/work/${x.slug}` === clean)
  if (pages[clean]) [title, description, name] = pages[clean]
  else if (s) { title = `${s.seoTitle} - Mirellix`; description = s.seoDescription || s.line; name = s.short; parent = ['Services', '/services']; extra = { '@type': 'Service', name: s.title, description: s.seoDescription || s.line, provider: { '@id': `${site.url}/#org` } } }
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
