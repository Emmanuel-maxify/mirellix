import Founder from '../components/Founder'
import Testimonials from '../components/Testimonials'
import Principles from '../components/Principles'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

const audiences = ['Startups', 'Small and medium-sized businesses', 'Entrepreneurs', 'Established companies', 'Educational institutions', 'Organisations going digital']
export default function About() {
  return (
    <>
      <PageHead trail={[['About', '/about']]} title="A studio that looks hard before it draws.">Mirellix combines creativity, technology, research and strategic thinking to make useful digital work.</PageHead>
      <Founder cta={false} />
      <section className="light section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <h2 className="h-sec">Who we can help</h2>
          <ul className="border-t border-ink/20">{audiences.map((a) => <li key={a} className="border-b border-ink/20 py-5 font-display text-2xl md:text-3xl">{a}</li>)}</ul>
        </div>
      </section>
      <Principles />
      <Testimonials />
      <Closing />
    </>
  )
}
