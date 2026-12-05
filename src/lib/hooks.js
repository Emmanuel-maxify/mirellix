import { useEffect, useState, useRef } from 'react'

export const asset = (p) => `${import.meta.env.BASE_URL}${p}`

export function useMedia(query) {
  const [match, setMatch] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}
export const useReducedMotionPref = () => useMedia('(prefers-reduced-motion: reduce)')

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return el.classList.add('in')
    // Observe the parent: a fully clipped element reports no visible area of its own.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { rootMargin: '0px 0px -6% 0px' })
    io.observe(el.parentElement || el)
    return () => io.disconnect()
  }, [])
  return ref
}
