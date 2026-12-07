import Process from '../components/Process'
import Principles from '../components/Principles'
import Closing from '../components/Closing'
import { PageHead } from '../components/ui'

const ways = [
  ['One point of contact.', 'You deal with the person doing the work, not a layer of account managers.'],
  ['Early and often.', 'You see work in progress, not only the finished piece.'],
  ['Written decisions.', 'Key choices are recorded so nothing is forgotten or reinterpreted.'],
  ['Fair handover.', 'You receive the files and notes you need, so you are never locked in.'],
]
export default function Approach() {
  return (
    <>
      <PageHead trail={[['Approach', '/approach']]} title="Four moves. No mystery.">Good projects are not magic. They are four clear stages, and each one ends with something you can read, click or use. You will always know where we are, what we need from you and what comes next.</PageHead>
      <h2 className="sr-only">The four stages</h2>
      <Process heading={false} cta={false} />
      <Principles />
      <section className="wrap section border-t border-line">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="h-sec mb-10">How we work with you</h2>
            <ul className="border-t border-line">{ways.map(([t, d]) => <li key={t} className="border-b border-line py-6"><strong className="font-display text-2xl font-medium">{t}</strong><p className="mt-2 text-mist">{d}</p></li>)}</ul>
          </div>
          <div>
            <h2 className="h-sec mb-10">What we need from you</h2>
            <p className="lede text-mist">A clear contact, honest feedback in good time and access to the people or materials we need. If something is blocking progress, we will tell you plainly and say what would unblock it.</p>
          </div>
        </div>
      </section>
      <Closing title="Ready to start with Understand?" body="Send a few honest lines about your business and what you want to change. We reply within one working day." label="Start a project" />
    </>
  )
}
