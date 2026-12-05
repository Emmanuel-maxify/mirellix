import { PageHead } from '../components/ui'
import { site } from '../config/site'

const sections = [
  ['What we collect', 'Only what you type into the project enquiry form: your name, email address, optional company, budget and phone number, the service you choose, your preferred contact method and your project description.'],
  ['Why we use it', 'To reply to your enquiry, prepare a proposal and manage any work that follows. We do not sell your details.'],
  ['Who processes it', '[To be completed: name the form delivery service, hosting provider and email provider once chosen.]'],
  ['Storage in your browser', 'The services you add to your brief are kept in your browser’s session storage so they survive page changes. It is cleared when the tab is closed. This site sets no advertising cookies and includes no analytics.'],
  ['How long we keep it', '[To be completed: state your retention period.]'],
  ['Your choices', 'You can ask to see, correct or delete the information you sent us. Data protection law that applies to you, including the Nigeria Data Protection Act 2023, may give you further rights.'],
]
export default function Privacy() {
  return (
    <>
      <PageHead trail={[['Privacy policy', '/privacy']]} title="Privacy policy">This is a working draft. Complete the bracketed items and have it reviewed before launch.</PageHead>
      <div className="wrap max-w-4xl pb-32">
        {sections.map(([h, t]) => <section key={h} className="border-t border-line py-8"><h2 className="text-2xl">{h}</h2><p className="mt-3 max-w-2xl text-mist">{t}</p></section>)}
        <section className="border-t border-line py-8"><h2 className="text-2xl">Contact</h2><p className="mt-3 text-mist">{site.email || '[To be completed: privacy contact email.]'}</p></section>
      </div>
    </>
  )
}
