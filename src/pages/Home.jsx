import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Statement from '../components/Statement'
import Showcase from '../components/Showcase'
import ServiceDeck from '../components/ServiceDeck'
import CardStack from '../components/CardStack'
import Process from '../components/Process'
import Proof from '../components/Proof'
import Principles from '../components/Principles'
import Founder from '../components/Founder'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Showcase />
      <Statement />
      <ServiceDeck />
      <CardStack />
      <Process />
      <Principles />
      <Proof />
      <Founder />
      <Testimonials />
      <Contact />
    </>
  )
}
