import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { MoveHorizontal } from 'lucide-react'
import { Art, Button } from './ui'
import { asset, useReducedMotionPref } from '../lib/hooks'
import { founder, studioStatus } from '../content/studio'
import { services } from '../content/services'
import { useBrief } from '../lib/brief'
import { AddToBrief } from './Services'

const img = (n) => ({ src: asset(`img/${n}-640.webp`), srcSet: `${asset(`img/${n}-640.webp`)} 640w, ${asset(`img/${n}-1024.webp`)} 1024w`, sizes: '(min-width: 1024px) 40vw, 92vw', width: 1024, height: 1280 })
const chips = [
  ['Websites', 'bg-bone text-ink', 'left-0 top-[24%]', '0s'],
  ['Identity', 'bg-sky text-ink', 'right-0 top-[42%]', '-2s'],
  ['Product design', 'bg-cobalt text-white', 'left-[1%] top-[55%]', '-4s'],
]

// Drag across the jacket: one side is the photograph as shot, the other is dressed in the brand colour.
function Mirror() {
  const reduce = useReducedMotionPref()
  const [pos, setPos] = useState(50)
  const intro = useRef(null)
  useEffect(() => {
    if (reduce) return
    intro.current = animate(88, 50, { duration: 1.8, delay: 0.6, ease: [0.2, 0.7, 0.1, 1], onUpdate: (v) => setPos(Math.round(v)) })
    return () => intro.current?.stop()
  }, [reduce])
  const set = (v) => { intro.current?.stop(); setPos(v) }
  return (
    <>
      <img {...img('portrait-blue')} fetchPriority="high" alt={`${founder.name}, ${founder.role}, in a suit and tie`} className="absolute inset-0 size-full" />
      <img {...img('portrait')} alt="" className="absolute inset-0 size-full" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <div className="absolute inset-x-0 top-[66%] bottom-0">
        <input type="range" min="4" max="96" value={pos} onChange={(e) => set(Number(e.target.value))} onPointerDown={() => intro.current?.stop()}
          className="compare absolute inset-0 z-10 m-0 size-full" aria-label="Compare the jacket: left of the line is as photographed, right is in Mirellix blue" aria-valuetext={`${pos}% as photographed`} />
        <div aria-hidden="true" className="knob pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90" style={{ left: `${pos}%` }}>
          <span className="absolute top-[22%] left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-white text-ink shadow-xl"><MoveHorizontal size={20} /></span>
        </div>
      </div>
    </>
  )
}

export default function Hero() {
  const reduce = useReducedMotionPref()
  const { items } = useBrief()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 })
  const ringX = useTransform(sx, (v) => v * -56), ringY = useTransform(sy, (v) => v * -40)
  const faceX = useTransform(sx, (v) => v * 16)
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <section onPointerMove={move} className="aurora relative isolate overflow-hidden">
      <div aria-hidden="true" className="glow absolute inset-0 -z-10" />
      <div className="wrap grid items-end gap-x-10 pt-28 lg:min-h-[100svh] lg:grid-cols-[1.2fr_.8fr] lg:pt-24">
        <div className="contents lg:block lg:self-center lg:pb-14">
          <div className="order-1">
            <p className="rise mb-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 py-2 pr-5 pl-4 text-sm backdrop-blur">
              <span className="relative flex size-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-sky opacity-70" /><span className="relative size-2.5 rounded-full bg-sky" /></span>
              {studioStatus}
            </p>
            <h1 className="h-hero uppercase">
              <span className="focus-in block">Look as</span>
              <span className="focus-in block" style={{ animationDelay: '.14s' }}>good as</span>
              <span className="focus-in block" style={{ animationDelay: '.28s' }}>you are.</span>
            </h1>
          </div>
          <div className="rise order-3 py-8 lg:py-0" style={{ animationDelay: '.5s' }}>
            <p className="lede text-mist lg:mt-7">Mirellix is a design and build studio in Nigeria. We make websites, brand identities and digital products that show the real quality of your business, so the right customers trust you before they get in touch.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact">Start a project</Button>
              <Button to="/work" line icon={false}>See the work</Button>
            </div>
            <div className="mt-10 max-w-2xl border-t border-white/20 pt-5">
              <h2 className="!font-sans text-sm !font-normal !tracking-normal text-mist [font-stretch:100%]">Start your brief here. Tap what you need.</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => <li key={s.slug}><AddToBrief slug={s.slug} title={s.title} label={s.short} /></li>)}
              </ul>
              <p role="status" className="mt-3 min-h-6 text-sm text-sky">{items.length ? `${items.length} added. It will be waiting in the enquiry form.` : ''}</p>
            </div>
          </div>
        </div>
        <div className="rise relative order-2 mx-auto mt-6 aspect-[4/5] w-full max-w-[36rem] self-end lg:mt-0" style={{ animationDelay: '.3s' }}>
          <div aria-hidden="true" className="absolute inset-x-[6%] top-[5%] bottom-0 rounded-t-full bg-gradient-to-b from-sky via-cobalt to-[#07185c] shadow-[0_0_130px_rgb(15_91_255/.75)]" />
          <motion.div aria-hidden="true" style={{ x: ringX, y: ringY }} className="absolute -top-[4%] -right-[10%] w-[56%]"><Art name="hero" size={1100} eager className="float h-auto w-full" /></motion.div>
          <motion.div style={{ x: faceX }} className="absolute inset-0"><Mirror /></motion.div>
          <ul aria-label="Some of what we do" className="contents">
            {chips.map(([t, tone, at, d]) => <li key={t} className={`bob pointer-events-none absolute list-none rounded-full px-4 py-2 text-sm font-medium shadow-xl ${tone} ${at}`} style={{ animationDelay: d }}>{t}</li>)}
          </ul>
          <p className="pointer-events-none absolute bottom-4 left-4 rounded-xl bg-ink/75 px-4 py-2 backdrop-blur"><strong className="block font-display leading-tight">{founder.name}</strong><span className="text-sm text-mist">{founder.role}</span></p>
        </div>
      </div>
    </section>
  )
}
