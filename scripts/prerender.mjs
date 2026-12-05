// Writes one static HTML file per route, plus sitemap.xml, robots.txt and 404.html.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
const root = path.resolve(import.meta.dirname, '..')
const { render, routes, getMeta, site } = await import(path.join(root, 'dist-ssr/entry-server.js'))
const template = await readFile(path.join(root, 'dist/index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route) {
  const m = getMeta(route)
  const head = [
    `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${m.url}" />`,
    ...(m.noindex ? [] : [
      '<meta property="og:type" content="website" />', '<meta property="og:site_name" content="Mirellix" />',
      `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`,
      `<meta property="og:url" content="${m.url}" />`, `<meta property="og:image" content="${m.image}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<script type="application/ld+json" id="ld">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
    ]),
  ].join('\n    ')
  const ssr = route.replace(/\/+$/, '') + '/'
  return template
    .replace('<!--head-->', () => head)
    .replace(/<title>.*<\/title>/, () => `<title>${esc(m.title)}</title>`)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-ssr="${ssr}">${render(route)}</div>`)
}
for (const route of routes) {
  const dir = path.join(root, 'dist', route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), page(route))
}
await writeFile(path.join(root, 'dist/404.html'), page('/404').replace(/ data-ssr="[^"]*"/, ''))
const urls = routes.map((r) => `  <url><loc>${getMeta(r).url}</loc></url>`).join('\n')
await writeFile(path.join(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(path.join(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerendered ${routes.length} routes for ${site.url}`)
if (site.url.includes('example.com')) console.warn('WARNING: set VITE_SITE_URL before deploying; canonical URLs currently use example.com.')
