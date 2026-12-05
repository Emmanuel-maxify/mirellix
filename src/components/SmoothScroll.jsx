import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

let lenis = null
export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  document.getElementById('main')?.focus({ preventScroll: true })
}

export default function SmoothScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Smooth wheel scrolling for mouse users only; touch devices keep native scrolling.
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.12, autoRaf: true })
    return () => { lenis.destroy(); lenis = null }
  }, [])
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [pathname])
  return null
}
