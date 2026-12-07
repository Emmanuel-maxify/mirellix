import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useReducedMotionPref } from '../lib/hooks'

const text = 'Plenty of good businesses look smaller than they are: a dated website, a logo stretched to fit, five shades of the same brand colour. We close that gap, and we do it honestly.'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  const filter = useTransform(progress, range, ['blur(4px)', 'blur(0px)'])
  return <motion.span style={{ opacity, filter }}>{children} </motion.span>
}
export default function Statement() {
  const ref = useRef(null)
  const reduce = useReducedMotionPref()
  const [live, setLive] = useState(false)
  useEffect(() => setLive(true), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <section className="light section">
      <div className="wrap">
        <p ref={ref} className="max-w-6xl font-display text-[clamp(1.8rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-.03em]">
          {live && !reduce ? words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>{w}</Word>) : text}
        </p>
      </div>
    </section>
  )
}
