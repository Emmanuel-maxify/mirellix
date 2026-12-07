import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { services, getService } from '../content/services'
import { useBrief } from '../lib/brief'
import { site } from '../config/site'
import { Button, whatsappLink } from './ui'

const empty = { name: '', email: '', company: '', service: '', budget: '', description: '', method: 'Email', phone: '', website: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter an email address like name@company.com.'
  if (!v.service) e.service = 'Choose a service, or “Not sure yet”.'
  if (v.description.trim().length < 20) e.description = 'Tell us a little more, at least 20 characters.'
  if (v.method !== 'Email' && v.phone.replace(/\D/g, '').length < 7) e.phone = 'Add a number with its country code so we can reach you.'
  return e
}
const asText = (v) => [`Name: ${v.name}`, `Email: ${v.email}`, `Company: ${v.company || 'Not given'}`, `Service: ${v.service}`, `Budget: ${v.budget || 'Not given'}`, `Preferred contact: ${v.method}${v.phone ? ` (${v.phone})` : ''}`, '', v.description].join('\n')

export default function ContactForm() {
  const { items, clear } = useBrief()
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed | unconfigured
  const [copied, setCopied] = useState(false)
  const briefText = items.map((s) => getService(s)?.short).filter(Boolean).join(', ')

  useEffect(() => { setV((o) => ({ ...o, service: briefText || (services.some((s) => s.short === o.service) || o.service === 'Not sure yet' ? o.service : '') })) }, [briefText])

  const set = (e) => {
    const next = { ...v, [e.target.name]: e.target.value }
    setV(next)
    if (Object.keys(errors).length) setErrors(validate(next))
    if (status !== 'sending') setStatus('idle')
  }
  async function submit(ev) {
    ev.preventDefault()
    const form = ev.currentTarget
    const e = validate(v)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) return form.elements[first]?.focus()
    if (v.website) return // honeypot filled: silently drop automated spam
    if (!site.formEndpoint) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const { website, ...data } = v
      const res = await fetch(site.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, subject: `Project enquiry from ${v.name}`, ...(site.formAccessKey && { access_key: site.formAccessKey }) }),
        signal: AbortSignal.timeout(15000),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || body.success === false) throw new Error('rejected')
      setStatus('sent'); setV(empty); clear()
    } catch { setStatus('failed') }
  }
  const copy = async () => { try { await navigator.clipboard.writeText(asText(v)); setCopied(true) } catch { setCopied(false); document.getElementById('enquiry-text')?.select() } }

  const field = (name, label, props = {}) => {
    const { as: As = 'input', children, hint, ...rest } = props
    return (
      <div className="field">
        <label htmlFor={`f-${name}`}>{label}</label>
        <As id={`f-${name}`} name={name} value={v[name]} onChange={set} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : hint ? `h-${name}` : undefined} {...rest}>{children}</As>
        {hint && !errors[name] && <p className="mt-1 text-sm text-mist" id={`h-${name}`}>{hint}</p>}
        {errors[name] && <p className="err" id={`e-${name}`}>{errors[name]}</p>}
      </div>
    )
  }
  if (status === 'sent') return (
    <div role="status" className="rounded-2xl border border-sky p-8"><h3 className="h-sub">Thank you, your enquiry is in.</h3><p className="mt-4 text-mist">We will reply within one working day. If it is urgent, email {site.email || 'us'}.</p><div className="mt-6"><Button line onClick={() => setStatus('idle')} icon={false}>Send another enquiry</Button></div></div>
  )
  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-label="Project enquiry">
      {field('name', 'Full name', { autoComplete: 'name', required: true })}
      {field('email', 'Email address', { type: 'email', autoComplete: 'email', required: true, hint: 'We’ll reply here.' })}
      {field('company', 'Company or organisation (optional)', { autoComplete: 'organization' })}
      {field('service', 'What do you need?', { as: 'select', required: true, hint: 'Choose one. Not sure yet is fine.', children: (<>
        <option value="">Choose one</option>
        {items.length > 1 && <option value={briefText}>From your brief: {briefText}</option>}
        {services.map((s) => <option key={s.slug} value={s.short}>{s.short}</option>)}
        <option value="Not sure yet">Not sure yet</option>
      </>) })}
      <div className="sm:col-span-2">{field('budget', 'Project budget (optional)', { placeholder: 'A figure or range, with currency', hint: 'A rough range helps us recommend something realistic.' })}</div>
      <div className="sm:col-span-2">{field('description', 'Tell us about your project', { as: 'textarea', rows: 4, required: true, placeholder: 'What does your business do, and what do you want to change?' })}</div>
      <fieldset className="field sm:col-span-2">
        <legend>How should we reply?</legend>
        <div className="flex flex-wrap gap-2">
          {['Email', 'WhatsApp', 'Phone call'].map((m) => (
            <label key={m} className={`!mb-0 flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 has-focus-visible:outline-2 has-focus-visible:outline-sky ${v.method === m ? 'border-sky !text-sky' : 'border-line'}`}>
              <input type="radio" name="method" value={m} checked={v.method === m} onChange={set} className="accent-sky" />{m}
            </label>
          ))}
        </div>
      </fieldset>
      {v.method !== 'Email' && <div className="sm:col-span-2">{field('phone', 'Phone or WhatsApp number', { type: 'tel', autoComplete: 'tel', required: true })}</div>}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set} /></label></div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="max-w-xs text-sm text-mist">We use these details only to reply to you. See the <Link to="/privacy" className="underline">privacy policy</Link>.</p>
        <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</Button>
      </div>
      <div className="sm:col-span-2" role="status" aria-live="polite">
        {(status === 'failed' || status === 'unconfigured') && (
          <div className="rounded-xl border border-danger p-6">
            <p className="font-medium text-danger">Your enquiry has not been sent.</p>
            <p className="mt-1 text-mist">{status === 'failed' ? `Something went wrong and your message did not send. Please try again, or email us directly at ${site.email || 'us'}.` : 'Online delivery is not connected on this site yet. Your answers are saved below so you can copy them.'}</p>
            <textarea id="enquiry-text" readOnly rows={6} value={asText(v)} aria-label="Your enquiry as text" className="mt-4 w-full rounded-lg border border-line bg-ink p-3 text-sm" />
            <div className="mt-4 flex flex-wrap gap-3">
              <Button line icon={false} onClick={copy}>{copied ? 'Copied' : 'Copy enquiry'}</Button>
              {site.email && <a className="btn btn-line" href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(asText(v))}`}>Open in email</a>}
              {site.whatsapp && <Button line href={whatsappLink(asText(v))}>Open in WhatsApp</Button>}
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
