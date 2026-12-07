import { Portrait } from '../components/Founder'
import Closing from '../components/Closing'
import { Button, PageHead, Reveal } from '../components/ui'
import { founder } from '../content/studio'

export default function About() {
  return (
    <>
      <PageHead trail={[['About', '/about']]} title="You deal with a person, not a ticket queue.">Mirellix is a design and build studio in Nigeria. We make websites, brand identities and digital products for businesses that are better than they look.</PageHead>
      <section className="section border-t border-line" aria-label="Founder story">
        <div className="wrap grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
          <Portrait />
          <div>
            <Reveal as="h2" className="h-sec">Why Mirellix exists</Reveal>
            <div className="mt-8 space-y-5 max-w-xl text-mist">
              {founder.story.map((p, i) => <p key={i} className={i === 0 ? 'lede text-bone' : ''}>{p}</p>)}
            </div>
            <p className="mt-8 font-display text-xl">Emmanuel, Founder, Mirellix</p>
            <div className="mt-8"><Button to="/contact">Tell us what you’re building</Button></div>
          </div>
        </div>
      </section>
      <section className="light section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <h2 className="h-sec">What we stand for</h2>
          <ul className="border-t border-ink/20">{founder.valueDetails.map(([w, m]) => <li key={w} className="border-b border-ink/20 py-5"><span className="font-display text-2xl md:text-3xl">{w}</span><span className="mt-1 block text-ink/75">{m}</span></li>)}</ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="h-sec">Where we work</h2>
          <p className="lede mt-6 max-w-2xl text-mist">{founder.based}</p>
        </div>
      </section>
      <Closing />
    </>
  )
}
