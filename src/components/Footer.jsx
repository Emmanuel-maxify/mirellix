import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { nav, site } from '../config/site'
import { services } from '../content/services'
import { Logo, whatsappLink } from './ui'
import { scrollToTop } from './SmoothScroll'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-mist">{site.description}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="mb-4 !font-sans text-sm !tracking-normal text-mist">Explore</h2>
          <ul className="space-y-2">{nav.map((n) => <li key={n.to}><Link className="ulink" to={n.to}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="mb-4 !font-sans text-sm !tracking-normal text-mist">Services</h2>
          <ul className="space-y-2">{services.map((s) => <li key={s.slug}><Link className="ulink" to={`/services/${s.slug}`}>{s.short}</Link></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="mb-4 !font-sans text-sm !tracking-normal text-mist">Contact</h2>
          <ul className="space-y-2">
            <li>{site.email ? <a className="ulink break-all" href={`mailto:${site.email}`}>{site.email}</a> : <span className="text-mist">Email address to be added</span>}</li>
            <li>{site.whatsapp ? <a className="ulink" href={whatsappLink('Hello Mirellix, I have a project in mind.')} target="_blank" rel="noreferrer">WhatsApp</a> : <span className="text-mist">WhatsApp number to be added</span>}</li>
            <li>Based in {site.base}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
            {site.socials.map((s) => <li key={s.label}>{s.url ? <a className="tag hover:bg-bone hover:text-ink" href={s.url} target="_blank" rel="noreferrer">{s.label}</a> : <span className="tag border-dashed text-mist" title="Link to be added">{s.label} soon</span>}</li>)}
          </ul>
        </div>
      </div>
      <div aria-hidden="true" className="group overflow-hidden pt-4 pb-2 text-center select-none">
        <p className="font-display text-[15.5vw] font-extrabold leading-[.82] tracking-[-.045em] text-sky transition-colors duration-500 group-hover:text-bone min-[92rem]:text-[14.25rem]">MIRELLIX</p>
        <p className="-mt-[.06em] -scale-y-100 bg-gradient-to-t from-cobalt to-transparent bg-clip-text font-display text-[15.5vw] font-extrabold leading-[.82] tracking-[-.045em] text-transparent opacity-80 [mask-image:linear-gradient(to_top,#000,transparent_75%)] transition-transform duration-700 ease-lens group-hover:translate-y-1 min-[92rem]:text-[14.25rem]">MIRELLIX</p>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-mist">
        <p>© {new Date().getFullYear()} Mirellix. All rights reserved.</p>
        <Link className="ulink" to="/privacy">Privacy policy</Link>
        <button type="button" onClick={scrollToTop} className="flex min-h-11 items-center gap-2 text-bone">Back to top <ArrowUp size={16} aria-hidden="true" /></button>
      </div>
    </footer>
  )
}
