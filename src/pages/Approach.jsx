import Process from '../components/Process'
import Principles from '../components/Principles'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

const faqs = [
  ['What happens after I send an enquiry?', 'We read it, reply with any questions, and suggest a conversation to understand the work before quoting.'],
  ['What do you need from us?', 'One person who can make decisions, honest information about the business, and timely feedback.'],
  ['Can we start small?', 'Yes. A research review or a single landing page is a sensible first step.'],
  ['Do you work outside Nigeria?', 'Yes. The studio is based in Nigeria and can work remotely with teams elsewhere.'],
]
export default function Approach() {
  return (
    <>
      <PageHead trail={[['Approach', '/approach']]} title="Understand first. Then make.">Four stages, each ending in something you can read, click or use.</PageHead>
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
