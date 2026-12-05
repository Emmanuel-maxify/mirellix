import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Keyboard, Parallax } from 'swiper/modules'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import 'swiper/css'
import { projects } from '../content/projects'
import { useReducedMotionPref } from '../lib/hooks'
import { Button, Reveal, WorkImage } from './ui'

export default function Showcase() {
  const reduce = useReducedMotionPref()
  const [swiper, setSwiper] = useState(null)
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const run = playing && !reduce && !hover
  useEffect(() => {
    if (!swiper?.autoplay) return
    // Restart from a clean state so an earlier pause cannot leave the timer stuck.
    swiper.autoplay.stop()
    if (run) swiper.autoplay.start()
  }, [swiper, run])
  return (
    <section className="show section overflow-hidden" aria-label="Selected work">
      <div className="wrap mb-12 grid items-end gap-6 md:grid-cols-2">
        <Reveal as="h2" className="h-sec">Work you can inspect</Reveal>
        <p className="lede text-mist md:justify-self-end">Drag, swipe or use the arrow keys. These are concept and internal projects, each labelled, none presented as client work.</p>
      </div>
      <div onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)}>
      <Swiper modules={[A11y, Autoplay, Keyboard, Parallax]} onSwiper={setSwiper} onSlideChange={(s) => setI(s.realIndex)}
        slidesPerView="auto" centeredSlides spaceBetween={16} rewind speed={reduce ? 0 : 900} parallax={!reduce} grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }} autoplay={{ delay: 4500, disableOnInteraction: false }}>
        {projects.map((p, n) => (
          <SwiperSlide key={p.slug}>
            <Link to={`/work/${p.slug}`} tabIndex={n === i ? 0 : -1} onFocus={() => setPlaying(false)} onClick={(e) => { if (n !== i) { e.preventDefault(); swiper.slideTo(n) } }} className="slide-card group block overflow-hidden rounded-2xl border border-line bg-slate">
              <div className="overflow-hidden" style={{ background: p.tint }}><div data-swiper-parallax="30%"><WorkImage id={`${p.key}-1`} alt={p.images[0][1]} sizes="78vw" className="transition duration-700 group-hover:scale-[1.04]" /></div></div>
              <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-6">
                <div data-swiper-parallax="-120">
                  <h3 className="text-3xl md:text-5xl">{p.name}</h3>
                  <p className="text-sm text-mist md:text-base">{p.kind} project, {p.categories.join(' and ').toLowerCase()}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-sky transition group-hover:rotate-45 md:size-14"><ArrowUpRight aria-hidden="true" /></span>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
      <div className="wrap mt-8 flex flex-wrap items-center gap-3">
        <button type="button" className="ctrl" aria-label="Previous project" onClick={() => swiper?.slidePrev()} disabled={i === 0}><ArrowLeft size={18} /></button>
        <button type="button" className="ctrl" aria-label="Next project" onClick={() => swiper?.slideNext()} disabled={i === projects.length - 1}><ArrowRight size={18} /></button>
        {!reduce && <button type="button" className="ctrl" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
        <ul className="order-last flex w-full flex-wrap gap-2 lg:order-none lg:ml-4 lg:w-auto">
          {projects.map((p, n) => <li key={p.slug}><button type="button" aria-current={n === i || undefined} onClick={() => swiper?.slideTo(n)} className={`min-h-11 rounded-full px-4 text-sm transition border ${n === i ? 'border-sky bg-sky text-ink' : 'border-line hover:border-bone'}`}>{p.name}</button></li>)}
        </ul>
        <Button to="/work" line className="ml-auto">All projects</Button>
      </div>
    </section>
  )
}
