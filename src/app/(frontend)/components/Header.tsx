'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

type Link = { label: string; href: string; id?: string | null }
type Btn = { label?: string | null; href?: string | null } | null | undefined

export default function Header({ links, login, signup }: { links: Link[]; login?: Btn; signup?: Btn }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  // current page: exact match, or a section prefix (/guides/x → /guides); in-page anchors never mark
  const cur = (h: string) => (!h.includes('#') && (h === path || (h !== '/' && path.startsWith(h + '/'))) ? 'page' : undefined)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const buttons = (
    <>
      {login?.label && <a className="btn btn-dark btn-sm" href={login.href || '#'}>{login.label}</a>}
      {signup?.label && <a className="btn btn-white btn-sm" href={signup.href || '#'}>{signup.label}</a>}
    </>
  )

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap hdr-in">
        <Link href="/" className="brand" aria-label="کورو، صفحه‌ی اصلی"><Logo height={28} /></Link>
        <nav aria-label="اصلی" className="hdr-nav">
          <ul>{links.map((l) => <li key={l.href + l.label}><a href={l.href} aria-current={cur(l.href)}>{l.label}</a></li>)}</ul>
        </nav>
        <div className="hdr-end">
          <ThemeToggle className="hdr-theme" />
          <div className="hdr-btns">{buttons}</div>
          <button className="hdr-menu" aria-expanded={open} aria-controls="mnav" aria-label={open ? 'بستن منو' : 'باز کردن منو'} onClick={() => setOpen(!open)}><span /><span /></button>
        </div>
      </div>
      <nav id="mnav" className="mnav" aria-label="منوی موبایل" hidden={!open}>
        <ul>{links.map((l) => <li key={l.href + l.label}><a href={l.href} aria-current={cur(l.href)} onClick={() => setOpen(false)}>{l.label}</a></li>)}</ul>
        <div className="mnav-btns">{buttons}</div>
      </nav>
    </header>
  )
}
