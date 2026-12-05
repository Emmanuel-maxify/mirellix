import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav } from '../config/site'
import { Button, Logo } from './ui'
import { useBrief } from '../lib/brief'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState({ solid: false, hidden: false })
  const { pathname } = useLocation()
  const { items } = useBrief()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setState({ solid: y > 24, hidden: y > 400 && y > last })
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const main = document.getElementById('main'), foot = document.querySelector('footer')
    document.documentElement.style.overflow = 'hidden'
    main?.setAttribute('inert', ''); foot?.setAttribute('inert', '')
    panelRef.current?.querySelector('a')?.focus()
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    const wide = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', key); window.addEventListener('resize', wide)
    return () => { document.documentElement.style.overflow = ''; main?.removeAttribute('inert'); foot?.removeAttribute('inert'); window.removeEventListener('keydown', key); window.removeEventListener('resize', wide) }
  }, [open])

  return (
    <>
      <header onFocus={() => setState((s) => ({ ...s, hidden: false }))}
        className={`fixed inset-x-0 top-0 z-50 border-b transition duration-500 ease-lens ${state.solid || open ? 'border-line bg-ink/90 backdrop-blur-md' : 'border-transparent'} ${state.hidden && !open ? '-translate-y-full' : ''}`}>
        <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8 text-[.9375rem]">
              {nav.map((n) => <li key={n.to}><NavLink to={n.to} end={n.to === '/'} className="ulink">{n.label}</NavLink></li>)}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <Button to="/contact" className="!min-h-11 !px-5 text-[.9375rem] max-sm:hidden">
              Start a project{items.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-xs text-sky" aria-label={`, ${items.length} services in your brief`}>{items.length}</span>}
            </Button>
            <button ref={toggleRef} type="button" className="grid size-11 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="mobile-menu" ref={panelRef} data-lenis-prevent className="page-in fixed inset-0 z-40 overflow-y-auto bg-ink pt-24 pb-10 lg:hidden">
          <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-10">
            <ul>
              {nav.map((n, i) => (
                <li key={n.to} className="rise border-b border-line" style={{ animationDelay: `${i * 0.05}s` }}>
                  <NavLink to={n.to} end={n.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block py-3 font-display text-4xl font-semibold tracking-tight ${isActive ? 'text-sky' : ''}`}>{n.label}</NavLink>
                </li>
              ))}
            </ul>
            <Button to="/contact" onClick={() => setOpen(false)} className="w-full">Start a project</Button>
          </nav>
        </div>
      )}
    </>
  )
}
