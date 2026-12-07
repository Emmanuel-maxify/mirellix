import { useState } from 'react'
import { Plus } from 'lucide-react'
import { principles } from '../content/studio'
import { Reveal } from './ui'

export default function Principles() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" aria-label="Why Mirellix">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4"><div className="lg:sticky lg:top-28"><Reveal as="h2" className="h-sec">House rules</Reveal><p className="lede mt-6 text-mist">Why choose Mirellix? Not because we call ourselves the best. Because you can hold us to these.</p></div></div>
        <ul className="border-t border-line lg:col-span-8">
          {principles.map(([title, text], i) => (
            <li key={title} className="border-b border-line">
              <h3 className="!leading-tight">
                <button type="button" id={`pr-b${i}`} aria-expanded={open === i} aria-controls={`pr-${i}`} onClick={() => setOpen(open === i ? -1 : i)} className={`flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(1.3rem,2.5vw,2.2rem)] transition-colors hover:text-sky ${open === i ? 'text-sky' : ''}`}>
                  {title}<Plus aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <div id={`pr-${i}`} role="region" aria-labelledby={`pr-b${i}`} className={`grid transition-all duration-500 ease-lens ${open === i ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><p className="lede pb-7 text-mist">{text}</p></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
