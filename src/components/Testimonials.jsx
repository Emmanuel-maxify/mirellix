import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCreative } from 'swiper/modules'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/effect-creative'
import { testimonials } from '../content/studio'
import { useReducedMotionPref } from '../lib/hooks'
import { Mark, Reveal } from './ui'

const colours = ['#8fe0ff', '#f2f7ff', '#b9ccff']

export default function Testimonials() {
  const reduce = useReducedMotionPref()
  const [swiper, setSwiper] = useState(null)
  const [i, setI] = useState(0)
  if (!testimonials.length) return null
  return (
    <section className="section" aria-label="Testimonials">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal as="h2" className="h-sec">What working with us is like</Reveal>
          {testimonials.some((t) => t.placeholder) && <p className="todo">Draft wording. Each card is replaced by a real client review before launch.</p>}
        </div>
        <Swiper modules={[A11y, EffectCreative]} effect="creative" speed={reduce ? 0 : 700} grabCursor rewind autoHeight={false}
          creativeEffect={{ prev: { translate: ['-110%', 0, -300], rotate: [0, 0, -8] }, next: { translate: ['110%', 0, -300], rotate: [0, 0, 8] } }}
          onSwiper={setSwiper} onSlideChange={(s) => setI(s.activeIndex)} className="rounded-3xl">
          {testimonials.map((t, n) => (
            <SwiperSlide key={n} className="!h-auto" inert={n !== i}>
              <figure className="grid h-full gap-10 rounded-3xl p-8 text-ink md:grid-cols-[1fr_15rem] md:p-14" style={{ background: colours[n % colours.length] }}>
                <blockquote className="font-display text-[clamp(1.45rem,2.8vw,2.6rem)] font-medium leading-[1.12] tracking-[-.025em]"><p>{t.quote}</p></blockquote>
                <figcaption className="flex items-center gap-4 self-end md:block">
                  {t.photo ? <img src={t.photo} alt="" className="mb-4 size-16 rounded-full object-cover" /> : <span className="mb-4 grid size-16 shrink-0 place-items-center rounded-full border border-dashed border-ink/60"><Mark className="size-7" /></span>}
                  <span><strong className="block font-medium">{t.name}</strong><span>{t.role}{t.org ? `, ${t.org}` : ''}</span></span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="mt-8 flex items-center gap-3">
          <button type="button" className="ctrl" aria-label="Previous testimonial" onClick={() => (i ? swiper?.slidePrev() : swiper?.slideTo(testimonials.length - 1))}><ArrowLeft size={18} /></button>
          <button type="button" className="ctrl" aria-label="Next testimonial" onClick={() => (i < testimonials.length - 1 ? swiper?.slideNext() : swiper?.slideTo(0))}><ArrowRight size={18} /></button>
          <span className="ml-3 text-sm text-mist" role="status">{i + 1} of {testimonials.length}</span>
        </div>
      </div>
    </section>
  )
}
