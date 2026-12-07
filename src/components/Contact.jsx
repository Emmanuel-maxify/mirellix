import { Mail, MessageCircle, CalendarDays } from 'lucide-react'
import { site } from '../config/site'
import ContactForm from './ContactForm'
import { Art, Reveal, whatsappLink } from './ui'

function Channel({ icon: Icon, label, href, value }) {
  const body = <><Icon size={20} className="text-sky" aria-hidden="true" /><span><span className="block text-sm text-mist">{label}</span><span className="break-all">{value || 'To be added'}</span></span></>
  return <li className="border-b border-line">{href ? <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 py-4 hover:text-sky">{body}</a> : <div className="flex items-center gap-4 py-4">{body}</div>}</li>
}
export default function Contact({ page }) {
  const H = page ? 'h1' : 'h2'
  return (
    <section id="enquiry" className={`aurora relative isolate overflow-hidden bg-slate ${page ? 'pt-36 pb-24 md:pt-44' : 'section'}`} aria-label="Project enquiry">
      <div aria-hidden="true" className="absolute -top-20 -right-40 -z-10 w-[34rem] opacity-40"><Art name="hero" size={1100} className="h-auto w-full" /></div>
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {page ? <H className="h-page focus-in">Tell us what you’re building.</H> : <Reveal as={H} className="h-sec">Tell us what you’re building.</Reveal>}
          <p className="lede mt-6 text-mist">{page ? 'A few honest lines about your business and what you want to change is enough to start. We reply within one working day, with questions rather than a sales pitch.' : 'A few honest lines about your business and what you want to change is enough to start. We reply within one working day.'}</p>
          <ul className="mt-10 border-t border-line">
            <Channel icon={Mail} label="Email" value={site.email} href={site.email && `mailto:${site.email}`} />
            {site.whatsapp && <Channel icon={MessageCircle} label="WhatsApp" value={`+${site.whatsapp}`} href={whatsappLink('Hello Mirellix, I have a project in mind.')} />}
            {site.bookingUrl && <Channel icon={CalendarDays} label="Book a call" value="Choose a time" href={site.bookingUrl} />}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7"><ContactForm /></div>
      </div>
      {page && (
        <div className="wrap mt-20">
          <h2 className="h-sub">What happens next</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {['We read your enquiry and reply within one working day.', 'We ask a few questions, or suggest a short call.', 'If it is a fit, we send a clear scope and plan. If it is not, we tell you honestly and point you to something better.'].map((t, i) => (
              <li key={t} className="border-t border-line pt-5"><span className="font-display text-2xl text-sky">{String(i + 1).padStart(2, '0')}</span><p className="mt-3 text-mist">{t}</p></li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
