import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import SmoothScroll from './components/SmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import { BriefProvider } from './lib/brief'
import { getMeta } from './lib/seo'
import Home from './pages/Home'
import Work from './pages/Work'
import Project from './pages/Project'
import ServicesPage from './pages/ServicesPage'
import ServicePage from './pages/ServicePage'
import Approach from './pages/Approach'
import About from './pages/About'
import ContactPage from './pages/ContactPage'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

function useHead() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    const m = getMeta(pathname)
    document.title = m.title
    const set = (sel, attr, val) => val && document.head.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', m.description)
    set('link[rel="canonical"]', 'href', m.url)
    set('meta[property="og:title"]', 'content', m.title)
    set('meta[property="og:description"]', 'content', m.description)
    set('meta[property="og:url"]', 'content', m.url)
    set('meta[property="og:image"]', 'content', m.image)
    const ld = document.getElementById('ld')
    if (ld && m.jsonLd) ld.textContent = JSON.stringify(m.jsonLd)
    if (first.current) first.current = false
    else document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
}
export default function App() {
  useHead()
  const { pathname } = useLocation()
  return (
    <BriefProvider>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }} className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-sky focus:px-5 focus:py-3 focus:text-ink">Skip to content</a>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <div key={pathname} className="page-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/approach" element={<Approach />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </BriefProvider>
  )
}
