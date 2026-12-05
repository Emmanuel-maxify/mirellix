import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { weCreate } from '../content/studio'
import { Mark } from './ui'

function Row({ items, back, hidden, className }) {
  return (
    <div aria-hidden={hidden || undefined} className={`overflow-hidden py-4 ${className}`}>
      <div className={`flex w-max motion-reduce:w-full ${back ? 'marquee-back' : 'marquee'}`}>
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 || undefined} className={`flex motion-reduce:flex-wrap ${k === 1 ? 'motion-reduce:hidden' : ''}`}>
            {items.map((w) => <li key={w} className="flex items-center gap-8 pl-8 font-display text-xl font-extrabold uppercase whitespace-nowrap md:text-3xl">{w}<Mark className="size-6" /></li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}
export default function Marquee() {
  const [paused, setPaused] = useState(false)
  return (
    <section aria-label="What we create" className="relative z-10 overflow-hidden py-10 md:py-14">
      <div className={`marquee-box -mx-6 ${paused ? 'paused' : ''}`}>
        <Row items={weCreate} className="-rotate-2 bg-sky text-ink" />
        <Row items={[...weCreate].reverse()} back hidden className="-mt-3 rotate-2 bg-cobalt text-white motion-reduce:hidden" />
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="absolute right-4 bottom-1 grid size-11 place-items-center rounded-full border border-line bg-ink motion-reduce:hidden" aria-label={paused ? 'Play scrolling ribbons' : 'Pause scrolling ribbons'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
    </section>
  )
}
