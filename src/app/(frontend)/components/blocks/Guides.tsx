'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/guides.css'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

export type GuideCard = { slug: string; title: string; audience: string; color: string; image: string; summary: string; day?: [string, string][] }

type ViewProps = {
  heading?: string
  text?: string
  more?: { label?: string | null; href?: string | null } | null
  prevLabel?: string
  nextLabel?: string
  guides: GuideCard[]
  /** h1 on the /guides index page, h2 on the home page */
  as?: 'h1' | 'h2'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const toGuideCard = (g: any): GuideCard => ({
  slug: String(g.slug || ''),
  title: String(g.title || ''),
  audience: String(g.audience || ''),
  color: String(g.color || '#2f5bd3'),
  image: src(g.closeup) || src(g.figure),
  summary: String(g.summary || ''),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  day: (g.day || []).map((d: any) => [String(d.time || ''), String(d.text || '')]),
})

function Card({ g }: { g: GuideCard }) {
  const lb = useT()
  const art = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const mv = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)

  useGSAP(() => {
    if (reduced() || !img.current) return
    mv.current = {
      x: gsap.quickTo(img.current, 'x', { duration: 0.5, ease: 'power3.out' }),
      y: gsap.quickTo(img.current, 'y', { duration: 0.5, ease: 'power3.out' }),
    }
  }, { scope: art })

  const move = (e: React.PointerEvent) => {
    if (!mv.current || !art.current) return
    const r = art.current.getBoundingClientRect()
    mv.current.x(((e.clientX - r.left) / r.width - 0.5) * 16)
    mv.current.y(((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  const enter = () => { if (!reduced() && img.current) gsap.to(img.current, { scale: 1.06, duration: 0.6, ease: 'power3.out' }) }
  const leave = () => {
    if (!img.current || reduced()) return
    mv.current?.x(0); mv.current?.y(0)
    gsap.to(img.current, { scale: 1, duration: 0.6, ease: 'power3.out' })
  }

  return (
    <a className="g-card g-log" href={`/guides/${g.slug}`} style={{ ['--g' as string]: g.color }} onPointerEnter={enter} onPointerLeave={leave}>
      <div className="g-top" ref={art} onPointerMove={move}>
        {g.image && <img ref={img} src={g.image} alt="" width={200} height={200} loading="lazy" />}
        <span><small>{lb('guides.today')}</small><b className="g-title">{g.audience ? lb('guides.team', { team: g.audience }) : g.title}</b></span>
      </div>
      <ol className="g-day">
        {(g.day?.length ? g.day : [['', g.summary]]).map(([t, x], i) => (
          <li key={i}>{t && <time>{t}</time>}<span>{x}</span></li>
        ))}
      </ol>
      <div className="g-foot2">
        <span className="g-done"><i aria-hidden="true" />{lb('guides.doneCount', { n: (g.day || []).length.toLocaleString('fa-IR') })}</span>
        <span className="g-read">{lb('guides.full')}</span>
      </div>
    </a>
  )
}

export function GuidesView({ heading, text, more, prevLabel, nextLabel, guides, as = 'h2' }: ViewProps) {
  const lb = useT()
  prevLabel ||= lb('guides.prev'); nextLabel ||= lb('guides.next')
  const row = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: true })
  const H = as

  useEffect(() => {
    const el = row.current
    if (!el) return
    const upd = () => {
      const pos = Math.abs(el.scrollLeft)
      const max = el.scrollWidth - el.clientWidth
      setEdge({ start: pos < 4, end: pos > max - 4 })
    }
    upd()
    el.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => { el.removeEventListener('scroll', upd); window.removeEventListener('resize', upd) }
  }, [guides.length])

  const go = (dir: 1 | -1) => {
    const el = row.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.g-card')
    const step = (card?.offsetWidth || 320) + 16
    const rtl = getComputedStyle(el).direction === 'rtl'
    el.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: reduced() ? 'auto' : 'smooth' })
  }

  const scrolls = !(edge.start && edge.end)

  return (
    <section className={`sec s-guides${as === "h1" ? " is-index" : ""}`}>
      <div className="wrap">
        <div className="g-head">
          <div>
            {heading && <H>{heading}</H>}
            {text && <p>{text}</p>}
          </div>
        <div className="g-foot g-actions">
          {scrolls && (
            <button type="button" className="g-arrow" aria-label={prevLabel} disabled={edge.start} onClick={() => go(-1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          )}
          {more?.label && <a className="g-all" href={more.href || '/guides'}>{more.label}</a>}
          {scrolls && (
            <button type="button" className="g-arrow" aria-label={nextLabel} disabled={edge.end} onClick={() => go(1)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          )}
        </div>
        </div>
        <div className="g-row" ref={row} data-count={guides.length}>
          {guides.map((g) => <Card key={g.slug} g={g} />)}
        </div>
      </div>
    </section>
  )
}

export default function Guides({ block, ctx }: SectionProps) {
  const limit = Number(block.limit) || 99
  return (
    <GuidesView
      heading={block.heading || ''}
      text={block.text || ''}
      more={block.more}
      prevLabel={block.prevLabel || undefined}
      nextLabel={block.nextLabel || undefined}
      guides={(ctx.guides || []).slice(0, limit).map(toGuideCard)}
    />
  )
}
