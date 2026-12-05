import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCards } from 'swiper/modules'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-cards'
import { projects } from '../content/projects'
import { useReducedMotionPref } from '../lib/hooks'
import { Button, Reveal, WorkImage } from './ui'

export default function CardStack() {
  const reduce = useReducedMotionPref()
  const [swiper, setSwiper] = useState(null)
  const [i, setI] = useState(0)
  const p = projects[i]
  return (
    <section className="stack aurora section overflow-hidden" aria-label="A closer look at the work">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Reveal as="h2" className="h-sec">Look closer.</Reveal>
          <p className="lede mt-6 text-mist">Phone screens, packaging and brand boards. Throw a card aside to see the next one.</p>
          <div aria-live="polite" className="mt-8 border-l-4 pl-5" style={{ borderColor: p.tint }}>
            <h3 className="text-3xl">{p.name}</h3>
            <p className="mt-1 text-mist">{p.kind} project. {p.deliverables.slice(0, 3).join(', ')}.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" className="ctrl" aria-label="Previous card" disabled={i === 0} onClick={() => swiper?.slidePrev()}><ArrowLeft size={18} /></button>
            <button type="button" className="ctrl" aria-label="Next card" disabled={i === projects.length - 1} onClick={() => swiper?.slideNext()}><ArrowRight size={18} /></button>
            <Button to={`/work/${p.slug}`}>Open {p.name}</Button>
          </div>
        </div>
        <div className="flex justify-center py-4">
          <Swiper modules={[A11y, EffectCards]} effect="cards" cardsEffect={{ perSlideOffset: 9, perSlideRotate: 3 }} grabCursor speed={reduce ? 0 : 500}
            onSwiper={setSwiper} onSlideChange={(s) => setI(s.activeIndex)} className="!mx-0">
            {projects.map((x) => <SwiperSlide key={x.slug} style={{ background: x.tint }}><WorkImage id={`${x.key}-2`} alt={x.images[1][1]} sizes="(min-width: 1024px) 40rem, 76vw" /></SwiperSlide>)}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
