import { useState } from 'react'
import { founder } from '../content/studio'
import { asset } from '../lib/hooks'
import { Button, Reveal } from './ui'

const srcSet = (n) => `${asset(`img/${n}-640.webp`)} 640w, ${asset(`img/${n}-1024.webp`)} 1024w`

// The photograph as shot, with the option to put the jacket in the studio blue. The face is never filtered.
export function Portrait() {
  const [blue, setBlue] = useState(false)
  const img = { sizes: '(min-width: 1024px) 36rem, 100vw', width: 1024, height: 1280, loading: 'lazy', decoding: 'async' }
  return (
    <figure className="mx-auto w-full max-w-[36rem]">
      <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-b from-sky via-cobalt to-[#07185c]">
        <img {...img} src={asset('img/portrait-640.webp')} srcSet={srcSet('portrait')} alt={`${founder.name}, ${founder.role}, in a suit and tie`} className="absolute inset-0 size-full object-cover transition duration-700 ease-lens group-hover:scale-[1.03]" />
        <img {...img} src={asset('img/portrait-blue-640.webp')} srcSet={srcSet('portrait-blue')} alt="" className={`absolute inset-0 size-full object-cover transition duration-700 ease-lens group-hover:scale-[1.03] ${blue ? 'opacity-100' : 'opacity-0'}`} />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4">
        <span><span className="font-display text-2xl font-extrabold">{founder.name}</span><span className="block text-sm text-mist">{founder.role}</span></span>
        <button type="button" aria-pressed={blue} onClick={() => setBlue(!blue)} className="min-h-11 rounded-full border border-line px-5 text-sm hover:border-bone aria-pressed:border-sky aria-pressed:bg-sky aria-pressed:text-ink">Studio blue jacket</button>
      </figcaption>
    </figure>
  )
}
export default function Founder({ cta = true }) {
  return (
    <section className="section border-t border-line" aria-label="About Mirellix">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Portrait />
        <div>
          <Reveal as="h2" className="h-sec">You deal with a person, not a ticket queue.</Reveal>
          <p className="lede mt-8">{founder.intro}</p>
          <p className="todo mt-6 max-w-xl text-mist"><strong className="block font-medium text-sky">Founder story, to be added</strong>{founder.bioPlaceholder}</p>
          <p className="mt-8 max-w-xl text-mist">{founder.philosophy}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Values">{founder.values.map((v) => <li key={v} className="tag !px-4 !py-1.5 !text-[.9375rem]">{v}</li>)}</ul>
          {cta && <div className="mt-10"><Button to="/about" line>About the studio</Button></div>}
        </div>
      </div>
    </section>
  )
}
