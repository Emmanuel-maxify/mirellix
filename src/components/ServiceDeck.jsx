import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Mousewheel, Scrollbar } from 'swiper/modules'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/scrollbar'
import { services } from '../content/services'
import { useBrief } from '../lib/brief'
import { AddToBrief } from './Services'
import { Art, Button, Reveal } from './ui'

const colours = ['#8fe0ff', '#f2f7ff', '#b9ccff', '#c9f0ff', '#dbe6ff']

export default function ServiceDeck() {
  const [swiper, setSwiper] = useState(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const { items } = useBrief()
  const sync = (s) => setEdge({ start: s.isBeginning, end: s.isEnd })
  return (
    <section className="deck section overflow-hidden bg-gradient-to-br from-[#0f5bff] via-[#0a47d1] to-[#08227a]" aria-label="Services">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div><Reveal as="h2" className="h-sec max-w-3xl">Pick your pieces. We build the whole picture.</Reveal><p className="lede mt-5 text-white">Add one service or several. Your selection carries into the enquiry form.</p></div>
          <div className="flex gap-3">
            <button type="button" className="ctrl" aria-label="Previous service" disabled={edge.start} onClick={() => swiper?.slidePrev()}><ArrowLeft size={18} /></button>
            <button type="button" className="ctrl" aria-label="Next service" disabled={edge.end} onClick={() => swiper?.slideNext()}><ArrowRight size={18} /></button>
          </div>
        </div>
        <Swiper modules={[A11y, Mousewheel, Scrollbar]} onSwiper={(s) => { setSwiper(s); sync(s) }} onSlideChange={sync} onProgress={sync} onResize={sync}
          slidesPerView="auto" spaceBetween={20} grabCursor watchSlidesProgress mousewheel={{ forceToAxis: true }} scrollbar={{ el: '.deck-bar', draggable: true }}>
          {services.map((s, i) => (
            <SwiperSlide key={s.slug}>
              <article onFocus={() => swiper?.slideTo(i)} className="light group flex h-full flex-col rounded-3xl p-7 transition-transform duration-500 ease-lens hover:-translate-y-2" style={{ background: colours[i] }}>
                <Art name={s.art} className="mx-auto h-auto w-52 transition duration-700 ease-lens group-hover:scale-110 group-hover:rotate-12" />
                <h3 className="mt-2 text-3xl">{s.title}</h3>
                <p className="mt-3 mb-7 text-ink/85">{s.line}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                  <AddToBrief slug={s.slug} title={s.title} />
                  <Link to={`/services/${s.slug}`} className="ulink font-medium" aria-label={`Discover ${s.title}`}>{s.linkLabel}</Link>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="deck-bar swiper-scrollbar mt-12" />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p role="status" className="text-lg">{items.length ? `${items.length} of ${services.length} services in your brief` : 'Your brief is empty so far. Tap a service to add it.'}</p>
          <Button to="/contact">{items.length ? 'Continue to enquiry' : 'Not sure which you need? Ask us'}</Button>
        </div>
      </div>
    </section>
  )
}
