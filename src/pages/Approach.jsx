import Process from '../components/Process'
import Principles from '../components/Principles'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

const faqs = [
  ['What happens after I send an enquiry?', 'We read it and reply with any questions. If it looks like a fit, we suggest a short conversation to understand the work before we quote.'],
  ['What do you need from us?', 'One person who can make decisions, honest information about the business, and feedback when we ask for it.'],
  ['Can we start small?', 'Yes. A single landing page, or one service on its own, is a sensible first step.'],
  ['How long will it take, and what will it cost?', 'Both depend on scope. After the first conversation you get a written proposal with the price, the schedule and exactly what is included.'],
  ['Can we work together remotely?', 'Yes. Everything from the first conversation to launch can happen online, with calls and shared files.'],
]
export default function Approach() {
  return (
    <>
      <PageHead trail={[['Approach', '/approach']]} title="Understand first. Then make.">Four stages. Each one ends in something you can read, click or use, so you always know where the project stands.</PageHead>
      <h2 className="sr-only">The four stages</h2>
      <Process heading={false} cta={false} />
      <Principles />
      <section className="wrap section border-t border-line">
        <h2 className="h-sec mb-10">Common questions</h2>
        <div className="border-t border-line">{faqs.map(([q, a]) => <details key={q} className="border-b border-line"><summary className="cursor-pointer py-6 font-display text-2xl hover:text-sky">{q}</summary><p className="lede pb-6 text-mist">{a}</p></details>)}</div>
      </section>
      <Closing title="Ready for stage one?" label="Tell us about the business" />
    </>
  )
}
