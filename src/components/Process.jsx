import { useEffect, useRef, useState } from 'react'
import { process } from '../content/studio'
import { asset } from '../lib/hooks'
import { Button, Reveal } from './ui'

const blur = [22, 12, 5, 0]
export default function Process({ heading = true, cta = true }) {
  const [step, setStep] = useState(0)
  const refs = useRef([])
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setStep(Number(e.target.dataset.i))), { rootMargin: '-48% 0px -48% 0px' })
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <section className="light section" aria-label="Our approach">
      <div className="wrap">
        {heading && <Reveal as="h2" className="h-sec mb-12 max-w-4xl">Four moves. No mystery.</Reveal>}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[14vh] flex h-[72vh] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f5bff] to-[#071650] p-8 text-bone">
              <p className="font-display text-3xl">{process[step].title}</p>
              <div className="relative mx-auto aspect-square w-full max-w-[min(30rem,48vh)]">
                <img src={asset('img/hero.webp')} alt="" loading="lazy" width="1100" height="1100" className="size-full transition-all duration-700 ease-lens motion-reduce:!blur-none" style={{ filter: `blur(${blur[step]}px)`, transform: `scale(${0.86 + step * 0.05}) rotate(${(3 - step) * -14}deg)` }} />
              </div>
              <div className="grid grid-cols-4 gap-2">{process.map((p, i) => <span key={p.title} className={`h-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-sky' : 'bg-line'}`} />)}</div>
            </div>
          </div>
          <ol>
            {process.map((p, i) => (
              <li key={p.title} data-i={i} ref={(el) => (refs.current[i] = el)} className="flex flex-col justify-center border-t border-ink/20 py-12 first:border-t-0 lg:min-h-[72vh] lg:border-t-0">
                <span className={`font-display text-[clamp(4.5rem,9vw,8.5rem)] font-extrabold leading-[.8] tracking-[-.06em] transition-colors duration-500 ${step === i ? 'text-cobalt' : 'text-cobalt lg:text-ink/55'}`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h-sec mt-6">{p.title}</h3>
                <p className="lede mt-5">{p.text}</p>
                <p className="mt-6 max-w-md border-l-2 border-cobalt pl-4 text-ink/75"><strong className="block font-medium text-ink">What you get</strong>{p.output}</p>
              </li>
            ))}
          </ol>
        </div>
        {cta && <div className="mt-8 flex justify-end"><Button to="/approach" line>See how we work</Button></div>}
      </div>
    </section>
  )
}
