import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getProject, projects } from '../content/projects'
import { Breadcrumbs, Button, Reveal, WorkImage } from '../components/ui'
import Closing from '../components/Closing'
import NotFound from './NotFound'

const Block = ({ title, children }) => (
  <div className="grid gap-4 border-t border-line py-12 md:grid-cols-12 md:py-16">
    <h2 className="h-sub md:col-span-4">{title}</h2>
    <div className="md:col-span-7 md:col-start-6">{children}</div>
  </div>
)
export default function Project() {
  const p = getProject(useParams().slug)
  if (!p) return <NotFound />
  const i = projects.indexOf(p)
  const related = [1, 2].map((n) => projects[(i + n) % projects.length])
  const facts = [['Type', p.kind === 'Concept' ? 'Concept project, not client work' : 'Internal Mirellix project'], ['Year', p.year], ['Disciplines', p.categories.join(', ')]]
  return (
    <article key={p.slug}>
      <header className="wrap pt-32 md:pt-44">
        <Breadcrumbs trail={[['Work', '/work'], [p.name, `/work/${p.slug}`]]} />
        <h1 className="focus-in text-[clamp(3.5rem,13vw,12rem)]">{p.name}</h1>
        <p className="lede rise mt-6 !max-w-2xl">{p.summary}</p>
        <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mist">{k}</dt><dd className="mt-1">{v}</dd></div>)}
        </dl>
      </header>
      <div className="wrap py-12">
        <div className="overflow-hidden rounded-2xl" style={{ background: p.tint }}><WorkImage eager id={`${p.key}-1`} alt={p.images[0][1]} sizes="(min-width: 1472px) 1360px, 100vw" /></div>
      </div>
      <div className="wrap">
        <Block title="Context"><p className="lede !max-w-2xl">{p.context}</p></Block>
        <Block title="The problem"><p className="lede !max-w-2xl">{p.problem}</p></Block>
        <Block title="Our approach"><p className="lede !max-w-2xl">{p.approach}</p></Block>
        <Block title="Process">
          <ol className="divide-y divide-line">{p.process.map(([t, d], n) => <li key={t} className="grid grid-cols-[3rem_1fr] py-4 first:pt-0"><span className="text-sky">{n + 1}</span><div><h3 className="text-xl">{t}</h3><p className="mt-1 text-mist">{d}</p></div></li>)}</ol>
        </Block>
      </div>
      <div className="wrap py-8">
        <Reveal><div className="overflow-hidden rounded-2xl" style={{ background: p.tint }}><WorkImage id={`${p.key}-2`} alt={p.images[1][1]} sizes="(min-width: 1472px) 1360px, 100vw" /></div></Reveal>
      </div>
      <div className="wrap pb-10">
        <Block title="Deliverables"><ul className="grid gap-x-8 sm:grid-cols-2">{p.deliverables.map((d) => <li key={d} className="border-b border-line py-3">{d}</li>)}</ul></Block>
        <Block title="Outcomes">
          {p.outcomes ? <ul>{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul> : <p className="text-mist">{p.kind === 'Concept' ? 'None to report. This is a concept, so it has not been launched or measured.' : 'No measured results are published for this project yet.'}</p>}
          <div className="mt-8"><Button to="/contact">Start a similar project</Button></div>
        </Block>
      </div>
      <section aria-labelledby="related" className="wrap border-t border-line py-20">
        <h2 id="related" className="h-sub mb-10">Related projects</h2>
        <ul className="grid gap-8 md:grid-cols-2">
          {related.map((r) => (
            <li key={r.slug}><Link to={`/work/${r.slug}`} className="group block">
              <div className="overflow-hidden rounded-xl"><WorkImage id={`${r.key}-1`} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="transition duration-700 ease-lens group-hover:scale-105" /></div>
              <p className="mt-4 flex items-center justify-between font-display text-3xl">{r.name}<ArrowUpRight aria-hidden="true" /></p>
              <p className="text-sm text-mist">{r.kind}: {r.categories.join(', ')}</p>
            </Link></li>
          ))}
        </ul>
      </section>
      <Closing title="Start a project with the same care." />
    </article>
  )
}
