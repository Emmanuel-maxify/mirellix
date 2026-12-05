import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { asset, useMedia, useReducedMotionPref } from '../lib/hooks'
import { WorkImage } from './ui'

const SIZE = 380
export default function ProjectList({ items }) {
  // Desktop with a mouse: rows with a cursor-following lens. Everything else: image cards.
  const lensMode = useMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
  const reduce = useReducedMotionPref()
  const [active, setActive] = useState(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const cfg = reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 260, damping: 30, mass: 0.6 }
  const sx = useSpring(x, cfg), sy = useSpring(y, cfg)
  const place = (cx, cy, jump) => {
    const px = Math.min(Math.max(cx - SIZE / 2, 8), window.innerWidth - SIZE - 24)
    const py = cy - SIZE / 2
    x.set(px); y.set(py)
    if (jump) { sx.jump(px); sy.jump(py) }
  }
  const current = items.find((p) => p.slug === active)

  if (!lensMode) {
    return (
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {items.map((p) => (
          <li key={p.slug}>
            <Link to={`/work/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-xl" style={{ background: p.tint }}><WorkImage id={`${p.key}-1`} alt={p.images[0][1]} sizes="(min-width: 768px) 50vw, 100vw" className="transition duration-700 ease-lens group-active:scale-[1.04] group-hover:scale-[1.04]" /></div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="h-sub">{p.name}</h3>
                  <p className="mt-1 text-sm text-mist">{p.categories.join(', ')}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1 text-sm"><span className="tag">{p.kind}</span><span className="text-mist">{p.year}</span></div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    )
  }
  return (
    <div onPointerLeave={() => setActive(null)} onPointerMove={(e) => place(e.clientX, e.clientY)}>
      <ul className="border-t border-line">
        {items.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link to={`/work/${p.slug}`}
              onPointerEnter={(e) => { if (!active) place(e.clientX, e.clientY, true); setActive(p.slug) }}
              onFocus={(e) => { if (!e.currentTarget.matches(':focus-visible')) return; const el = e.currentTarget; el.scrollIntoView({ block: 'nearest' }); const r = el.getBoundingClientRect(); place(r.left + r.width * 0.55, r.top + r.height / 2, true); setActive(p.slug) }}
              onBlur={() => setActive(null)}
              className={`grid grid-cols-12 items-center gap-6 py-9 transition-opacity duration-300 ${active && active !== p.slug ? 'opacity-35' : ''}`}>
              <h3 className={`col-span-6 text-[clamp(3rem,5.6vw,6rem)] transition-transform duration-500 ease-lens ${active === p.slug ? 'translate-x-5 text-sky' : ''}`}>{p.name}</h3>
              <p className="col-span-3 text-mist">{p.categories.join(', ')}</p>
              <p className="col-span-2"><span className="tag">{p.kind}</span></p>
              <p className="col-span-1 flex items-center justify-end gap-3 text-mist">{p.year}<ArrowUpRight size={18} aria-hidden="true" /></p>
            </Link>
          </li>
        ))}
      </ul>
      <motion.div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30" style={{ x: sx, y: sy, width: SIZE, height: SIZE }}>
        <AnimatePresence>
          {current && (
            <motion.div key="lens" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35, ease: [0.2, 0.7, 0.1, 1] }}
              className="relative size-full overflow-hidden rounded-full shadow-[0_30px_80px_rgba(0,0,0,.55)] ring-1 ring-white/40">
              <AnimatePresence initial={false}>
                <motion.img key={current.key} src={asset(`img/work/${current.key}-1-800.webp`)} alt="" initial={{ opacity: 0, scale: 1.3 }} animate={{ opacity: 1, scale: 1.08 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.5 }} className="absolute inset-0 size-full object-cover" />
              </AnimatePresence>
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(255,255,255,.35),inset_0_0_0_10px_rgba(6,9,15,.18)]" />
              <span className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4 py-1.5 text-sm whitespace-nowrap">Open case study</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
