'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

type H = { id: string; text: string }
type L = { label: string; href: string }
type Help = { title?: string; text?: string; link?: { label?: string; href?: string } } | null

export default function ProseToc({ headings, docs, help, label = 'در این صفحه' }: { headings: H[]; docs: L[]; help: Help; label?: string }) {
  const path = usePathname()
  const [active, setActive] = useState(headings[0]?.id)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[]
    const body = els[0]?.closest('.pr-body') as HTMLElement | null
    const onScroll = () => {
      let cur = els[0]?.id
      for (const el of els) if (el.getBoundingClientRect().top < 160) cur = el.id
      setActive(cur)
      if (body) {
        const r = body.getBoundingClientRect()
        const p = (innerHeight * 0.4 - r.top) / r.height
        setProgress(Math.min(1, Math.max(0, p)))
      }
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [headings])

  return (
    <aside className="pr-toc">
      {docs.length > 1 && (
        <nav className="lg-docs" aria-label="سندهای حقوقی">
          {docs.map((d) => (
            <Link key={d.href} href={d.href} aria-current={path === d.href ? 'page' : undefined}>{d.label}</Link>
          ))}
        </nav>
      )}
      <nav aria-label="فهرست مطالب">
        <small>{label}</small>
        <div className="lg-bar" aria-hidden="true"><i style={{ transform: `scaleX(${progress})` }} /></div>
        <ol>
          {headings.map((h) => (
            <li key={h.id}><a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}>{h.text}</a></li>
          ))}
        </ol>
      </nav>
      {help && (
        <div className="lg-help">
          <b>{help.title}</b>
          {help.text && <p>{help.text}</p>}
          {help.link?.href && <Link className="btn-dark" href={help.link.href}>{help.link.label}</Link>}
        </div>
      )}
    </aside>
  )
}
