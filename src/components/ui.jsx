import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { asset, useReveal } from '../lib/hooks'
import { site } from '../config/site'

// The mark is an M made of one shape and its reflection.
export function Mark({ className = 'size-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M4 35V5l15 15v14l-8-8v9Z" fill="currentColor" />
      <path d="M36 35V5L21 20v14l8-8v9Z" fill="currentColor" opacity=".55" />
    </svg>
  )
}
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Mirellix home">
      <Mark className="size-8 text-sky" />
      <span className="font-display text-[1.35rem] font-extrabold tracking-[-.03em]">Mirellix</span>
    </Link>
  )
}
export function Button({ to, href, line, children, icon = true, className = '', ...rest }) {
  const cls = `btn ${line ? 'btn-line' : 'btn-solid'} ${className}`
  const inner = <>{children}{icon && <ArrowUpRight size={18} aria-hidden="true" />}</>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...rest}>{inner}</a>
  return <button type="button" className={cls} {...rest}>{inner}</button>
}
export function Reveal({ as: Tag = 'div', className = '', children }) {
  const ref = useReveal()
  return <div><Tag ref={ref} className={`reveal ${className}`}>{children}</Tag></div>
}
export function WorkImage({ id, alt, eager, sizes = '100vw', className = '' }) {
  return (
    <img src={asset(`img/work/${id}-800.webp`)} srcSet={`${asset(`img/work/${id}-800.webp`)} 800w, ${asset(`img/work/${id}-1600.webp`)} 1600w`}
      sizes={sizes} alt={alt} width="1600" height="1100" loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-auto w-full ${className}`} />
  )
}
export function Art({ name, className = '', size = 560, eager }) {
  return <img src={asset(`img/${name}.webp`)} alt="" width={size} height={size} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} className={className} />
}
export function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-10 text-sm text-mist">
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        <li><Link className="ulink" to="/">Home</Link></li>
        {trail.map(([label, to], i) => (
          <li key={label} className="flex gap-2"><span aria-hidden="true">/</span>
            {i === trail.length - 1 ? <span aria-current="page" className="text-bone">{label}</span> : <Link className="ulink" to={to}>{label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
export function PageHead({ trail, title, children }) {
  return (
    <header className="wrap pt-32 pb-16 md:pt-44 md:pb-24">
      <Breadcrumbs trail={trail} />
      <h1 className="h-page focus-in max-w-6xl">{title}</h1>
      {children && <div className="lede rise mt-8 text-mist" style={{ animationDelay: '.25s' }}>{children}</div>}
    </header>
  )
}
export const whatsappLink = (text) => site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : ''
