import { Link } from 'react-router-dom'
import { Check, Plus, X } from 'lucide-react'
import { services, getService } from '../content/services'
import { useBrief } from '../lib/brief'
import { Art, Button, Reveal } from './ui'

export function AddToBrief({ slug, title, label }) {
  const { items, toggle } = useBrief()
  const on = items.includes(slug)
  return (
    <button type="button" aria-pressed={on} onClick={() => toggle(slug)} aria-label={`${on ? 'Remove from' : 'Add to'} brief: ${title}`}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-[.9375rem] transition ${on ? 'border-ink bg-ink text-white ring-1 ring-sky' : 'border-current/40 hover:border-current'}`}>
      {on ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}{label || (on ? 'In your brief' : 'Add to brief')}
    </button>
  )
}
function BriefPanel() {
  const { items, toggle } = useBrief()
  return (
    <aside aria-labelledby="brief-title" className="rounded-2xl border border-line bg-slate p-6 lg:sticky lg:top-28">
      <h3 id="brief-title" className="text-2xl">Your brief</h3>
      <p className="mt-1 text-sm text-mist" role="status">{items.length ? `${items.length} of ${services.length} services selected` : 'Your brief is empty so far. Tap a service to add it.'}</p>
      {items.length > 0 && (
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {items.map((s) => getService(s) && (
            <li key={s} className="flex items-center justify-between gap-3 py-1 text-[.9375rem]">{getService(s).short}
              <button type="button" onClick={() => toggle(s)} className="grid size-11 place-items-center text-mist hover:text-bone" aria-label={`Remove ${getService(s).short}`}><X size={16} /></button>
            </li>
          ))}
        </ul>
      )}
      <Button to="/contact" className="mt-6 w-full">{items.length ? 'Continue to enquiry' : 'Not sure which you need? Ask us'}</Button>
    </aside>
  )
}
export default function Services({ heading = true }) {
  return (
    <section className="section" aria-label="Services">
      <div className="wrap">
        {heading && (
          <div className="mb-14 grid items-end gap-6 md:grid-cols-2">
            <Reveal as="h2" className="h-sec">Choose what you need. Build your brief.</Reveal>
            <p className="lede text-mist md:justify-self-end">Pick one service or several. Your selection carries into the enquiry form, so you don’t have to explain it twice.</p>
          </div>
        )}
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] xl:grid-cols-[1fr_23rem]">
          <ul className="border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="group grid gap-x-8 gap-y-4 border-b border-line py-9 sm:grid-cols-[10rem_1fr] xl:grid-cols-[13rem_1fr]">
                <Link to={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true" className="relative block w-32 self-start sm:w-full">
                  <span className="absolute inset-[22%] rounded-full bg-cobalt/40 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
                  <Art name={s.art} className="relative h-auto w-full transition duration-700 ease-lens group-hover:scale-110 group-hover:rotate-6" />
                </Link>
                <div>
                  <h3 className="h-sub"><Link to={`/services/${s.slug}`} className="transition-colors hover:text-sky">{s.title}</Link></h3>
                  <p className="mt-3 max-w-xl text-mist">{s.line}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <AddToBrief slug={s.slug} title={s.title} />
                    <Link to={`/services/${s.slug}`} className="ulink" aria-label={`Discover ${s.title}`}>{s.linkLabel}</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div><BriefPanel /></div>
        </div>
      </div>
    </section>
  )
}