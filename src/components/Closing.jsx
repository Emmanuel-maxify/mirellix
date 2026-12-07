import { Art, Button, Reveal } from './ui'
export default function Closing({ title = 'Better than you look online? Let’s fix that.', body, to = '/contact', label = 'Start a project' }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-sky to-[#a8e8ff] text-ink">
      <div className="wrap section grid items-center gap-8 md:grid-cols-[1fr_18rem]">
        <div>
          <Reveal as="h2" className="h-page max-w-4xl">{title}</Reveal>
          {body && <p className="lede mt-6 max-w-2xl">{body}</p>}
          <div className="light mt-10 !bg-transparent"><Button to={to}>{label}</Button></div>
        </div>
        <Art name="s-brand" className="h-auto w-48 justify-self-end md:w-full" />
      </div>
    </section>
  )
}
