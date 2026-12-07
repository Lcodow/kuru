'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Logo from '../Logo'
import ThemeToggle from '../ThemeToggle'

type L = { label: string; href: string; id?: string | null }
type Btn = { label?: string | null; href?: string | null } | null | undefined

/** Event the action dock fires to open this menu (both live in different trees). */
export const MENU_EVENT = 'kuru:menu'

/**
 * Phone header: logo and two round buttons. The menu is a bottom sheet — it rises from where the
 * thumb is, holds the page links as large rows and the two account buttons at the bottom.
 */
export default function MobileHeader({ links, login, signup }: { links: L[]; login?: Btn; signup?: Btn }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePathname().replace(/^\/m(?=\/|$)/, '') || '/'
  const cur = (h: string) => (!h.includes('#') && (h === path || (h !== '/' && path.startsWith(h + '/'))) ? 'page' : undefined)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    const toggle = () => setOpen((o) => !o)
    on(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener(MENU_EVENT, toggle)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener(MENU_EVENT, toggle) }
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('m-locked', open)
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <header className={`mh ${scrolled ? 'is-scrolled' : ''}`}>
        <Link href="/" className="mh-logo" aria-label="کورو، صفحه‌ی اصلی"><Logo height={24} /></Link>
        <div className="mh-end">
          <ThemeToggle className="mh-btn" />
          <button type="button" className="mh-btn mh-menu" aria-expanded={open} aria-controls="msheet" aria-label={open ? 'بستن منو' : 'باز کردن منو'} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </header>
      <div className={`msheet-scrim ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <nav id="msheet" className={`msheet ${open ? 'is-open' : ''}`} aria-label="منو" aria-hidden={!open} inert={!open}>
        <span className="msheet-grip" aria-hidden="true" />
        <ul>
          {links.map((l) => (
            <li key={l.href + l.label}>
              <a href={l.href} aria-current={cur(l.href)} onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
              </a>
            </li>
          ))}
        </ul>
        <div className="msheet-btns">
          {login?.label && <a className="btn btn-dark btn-lg" href={login.href || '#'}>{login.label}</a>}
          {signup?.label && <a className="btn btn-white btn-lg" href={signup.href || '#'}>{signup.label}</a>}
        </div>
      </nav>
    </>
  )
}
