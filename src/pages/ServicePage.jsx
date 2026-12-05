import { Link, useParams } from 'react-router-dom'
import { getService, services } from '../content/services'
import { getProject } from '../content/projects'
import { AddToBrief } from '../components/Services'
import { Art, Breadcrumbs, Button, WorkImage } from '../components/ui'
import Closing from '../components/Closing'
import NotFound from './NotFound'

export default function ServicePage() {
  const s = getService(useParams().slug)
  if (!s) return <NotFound />
  const p = getProject(s.related)
  return (
    <div key={s.slug}>
      <header className="wrap grid items-center gap-8 pt-32 pb-20 md:pt-44 lg:grid-cols-[1fr_24rem]">
        <div>
          <Breadcrumbs trail={[['Services', '/services'], [s.short, `/services/${s.slug}`]]} />
          <h1 className="h-page focus-in">{s.title}</h1>
          <p className="lede rise mt-8 text-mist">{s.line}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4"><Button to="/contact">Enquire about this</Button><AddToBrief slug={s.slug} title={s.title} /></div>
        </div>
        <Art name={s.art} eager className="float h-auto w-full max-w-sm justify-self-center" />
      </header>
      <section className="light section">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div><h2 className="h-sub">What it can include</h2><ul className="mt-8 border-t border-ink/20">{s.includes.map((x) => <li key={x} className="border-b border-ink/20 py-4 font-display text-2xl">{x}</li>)}</ul></div>
          <div className="space-y-12">
            <div><h2 className="h-sub">A good fit when</h2><p className="lede mt-5">{s.goodFor}</p></div>
            <div><h2 className="h-sub">What we will ask you for</h2><ul className="mt-5 list-disc space-y-2 pl-5">{s.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h2 className="h-sub">Price and timing</h2><p className="mt-5 max-w-lg">Both depend on scope. After a first conversation you get a written proposal with the cost, schedule and what is included.</p><div className="mt-6"><Button to="/approach" line>See how we work</Button></div></div>
          </div>
        </div>
      </section>
      {p && (
        <section className="wrap section">
          <h2 className="h-sub mb-8">A related {p.kind.toLowerCase()} project</h2>
          <Link to={`/work/${p.slug}`} className="group grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl"><WorkImage id={`${p.key}-1`} alt={p.images[0][1]} sizes="(min-width: 768px) 50vw, 100vw" className="transition duration-700 ease-lens group-hover:scale-105" /></div>
            <div><h3 className="h-sec group-hover:text-sky">{p.name}</h3><p className="lede mt-5 text-mist">{p.summary}</p></div>
          </Link>
        </section>
      )}
      <nav aria-label="Other services" className="wrap border-t border-line py-14"><h2 className="h-sub mb-6">Other services</h2><ul className="flex flex-wrap gap-3">{services.filter((x) => x !== s).map((x) => <li key={x.slug}><Link className="tag !px-5 !py-2 !text-base hover:bg-bone hover:text-ink" to={`/services/${x.slug}`}>{x.short}</Link></li>)}</ul></nav>
      <Closing />
    </div>
  )
}
