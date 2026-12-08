import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Statement from '../components/Statement'
import Showcase from '../components/Showcase'
import ServiceDeck from '../components/ServiceDeck'
import CardStack from '../components/CardStack'
import Process from '../components/Process'
import Proof from '../components/Proof'
import Principles from '../components/Principles'
import CaseStudy from '../components/CaseStudy'
import Founder from '../components/Founder'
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
      <CaseStudy />
      <Founder />
      <Contact />
    </>
  )
}
