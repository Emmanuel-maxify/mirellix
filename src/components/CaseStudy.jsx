import { getProject } from '../content/projects'
import { Button, Reveal, WorkImage } from './ui'

// Featured case study spotlight for the home page. Content comes straight from
// the project record, so it can never drift from the full case study page.
export default function CaseStudy() {
  const p = getProject('lintel-homes-website')
  if (!p) return null
  return (
    <section className="section border-t border-line" aria-label={`Case study: ${p.name}`}>
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[.18em] text-sky">Featured case study</p>
            <Reveal as="h2" className="h-sec">{p.name}</Reveal>
          </div>
          <span className="tag !px-4 !py-1.5 !text-[.9375rem]">{p.kind}</span>
        </div>
        <p className="lede !max-w-2xl">{p.summary}</p>
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl" style={{ background: p.tint }}>
            <WorkImage eager id={`${p.key}-1`} alt={p.images[0][1]} sizes="(min-width: 1472px) 1360px, 100vw" />
          </div>
        </Reveal>
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="h-sub">The idea</h3>
            <p className="mt-5 max-w-xl text-mist">{p.approach}</p>
            <div className="mt-8 overflow-hidden rounded-2xl" style={{ background: p.tint }}>
              <WorkImage id={`${p.key}-2`} alt={p.images[1][1]} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
          <div>
            <h3 className="h-sub">How it was built</h3>
            <ol className="mt-5 divide-y divide-line">
              {p.process.map(([t, d], n) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] py-4 first:pt-0">
                  <span className="text-sky">{n + 1}</span>
                  <div><h4 className="text-xl">{t}</h4><p className="mt-1 text-mist">{d}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to={`/work/${p.slug}`}>Read the full case study</Button>
              <Button href={p.url} line>Visit the live site</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
