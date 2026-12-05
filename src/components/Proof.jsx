import { useEffect, useRef, useState } from 'react'
import { animate } from 'motion/react'
import { projects } from '../content/projects'
import { process } from '../content/studio'
import { routes } from '../lib/seo'
import { useReducedMotionPref } from '../lib/hooks'
import { Reveal } from './ui'

function Count({ to }) {
  const ref = useRef(null)
  const reduce = useReducedMotionPref()
  const [n, setN] = useState(to)
  useEffect(() => {
    if (reduce || !('IntersectionObserver' in window)) return setN(to)
    let ctl
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); ctl = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) }) } })
    io.observe(ref.current)
    return () => { io.disconnect(); ctl?.stop() }
  }, [to, reduce])
  return <span ref={ref}><span aria-hidden="true">{n}</span><span className="sr-only">{to}</span></span>
}
// Only facts a visitor can check. Add client results here once they are real and approved.
const cards = () => [
  [projects.length, 'projects you can open and judge for yourself, each labelled concept or internal', 'bg-sky text-ink', 'md:col-span-3'],
  [routes.length, 'pages on this site, each with its own address, title and description', 'bg-ink text-bone', 'md:col-span-3'],
  [process.length, 'stages, each ending in something you can read, click or use', 'bg-cobalt text-white', 'md:col-span-4'],
  [0, 'advertising cookies or trackers here', 'bg-[#cfe0ff] text-ink', 'md:col-span-2'],
]
export default function Proof() {
  return (
    <section className="light section" aria-label="Proof">
      <div className="wrap">
        <div className="mb-12 grid items-end gap-6 md:grid-cols-2">
          <Reveal as="h2" className="h-sec">Count it yourself.</Reveal>
          <p className="lede md:justify-self-end">We would rather show a small number that is true than a large one you have to take on trust.</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-6">
          {cards().map(([n, text, bg, span]) => (
            <li key={text} className={`flex min-h-64 flex-col justify-between gap-6 rounded-3xl p-7 transition-transform duration-500 ease-lens hover:-rotate-1 ${bg} ${span}`}>
              <span className="font-display text-[clamp(4.5rem,8.5vw,8rem)] font-extrabold leading-[.8] tracking-[-.05em]"><Count to={n} /></span>
              <p className="max-w-sm text-lg">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
