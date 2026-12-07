'use client'
import { useT } from '../../lib/labels'
import { useRef, useState } from 'react'
import '../../styles/sections/hero.css'
import '../../styles/sections/pages.css'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import { src } from '../../lib/media'
import AppMock from '../AppMock'
import { botStyle } from '../../lib/onColor'
import type { SectionProps } from '../../lib/data'

/**
 * Inner-page hero. Same grammar as the home hero: centred headline with this visit's agent inline,
 * a muted lead, one primary + one secondary button, then the page's subject full width.
 */
export default function PageHero({ block, ctx }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  const av = useRef<HTMLSpanElement>(null)
  const visual: string = block.visual || 'none'
  const bots = ctx.bots.filter((b) => b.inHero)
  const crew = ctx.bots.filter((b) => b.jobTitle || b.status).slice(0, 6)
  const img = src(block.image)

  useGSAP(() => {
    if (reduced()) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } })
    tl.from('.ph-eyebrow, .hero-h1 > *', { y: 24, opacity: 0, stagger: 0.07 })
    if (av.current) tl.from(av.current, { scale: 0, rotate: -40, duration: 1.1, ease: 'back.out(2)' }, '<0.15')
    tl.from('.hero-lead, .hero-ctas, .hero-note, .ph-updated', { y: 16, opacity: 0, stagger: 0.07 }, '<0.2')
    tl.from('.ph-visual', { y: 56, opacity: 0, duration: 1.3 }, '<0.1')
    tl.from('.ph-crew li', { y: 40, opacity: 0, stagger: 0.06, duration: 0.9 }, '<0.1')
    tl.from('.br-row', { x: 24, opacity: 0, stagger: 0.12, duration: 0.8 }, '<0.3')
  }, { scope: root })

  const hop = () => {
    if (reduced() || !av.current) return
    gsap.timeline()
      .to(av.current, { y: -16, scale: 1.08, duration: 0.22, ease: 'power2.out' })
      .to(av.current, { y: 0, scale: 1, duration: 0.5, ease: 'bounce.out' })
  }

  return (
    <section className={`hero ph is-${visual}`} ref={root} data-enter>
      <div className="hero-copy">
        {block.eyebrow && <span className="ph-eyebrow">{block.eyebrow}</span>}
        <h1 className="hero-h1">
          <span>{block.before}</span>
          <span ref={av} className="hero-av" aria-hidden="true" onPointerEnter={hop} />
          {block.after && <span>{block.after}</span>}
        </h1>
        {block.text && <p className="hero-lead">{block.text}</p>}
        {(block.primary?.label || block.secondary?.label) && (
          <div className="hero-ctas">
            {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
            {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
          </div>
        )}
        {block.note && <p className="hero-note">{block.note}</p>}
        {block.updated && <p className="ph-updated">{block.updated}</p>}
      </div>

      {visual === 'app' && <div className="ph-visual"><AppMock bots={bots} /></div>}
      {visual === 'brief' && block.brief && <Brief brief={block.brief} />}
      {visual === 'image' && img && (
        <div className="ph-visual ph-photo"><img src={img} alt="" width={1120} height={560} fetchPriority="high" /></div>
      )}
      {visual === 'crew' && crew.length > 0 && (
        <ul className="ph-crew wrap" aria-label="هم‌تیمی‌ها">
          {crew.map((b) => (
            <li key={b.id} style={botStyle(b.tint)}>
              {b.figure && <img src={b.figure} alt="" width={240} height={300} loading="eager" />}
              <span><b>{b.name}</b><small>{b.jobTitle || b.status}</small></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

type BriefItem = { id?: string; status?: 'done' | 'wait' | 'next'; text: string; time?: string; tool?: unknown }
type BriefData = { title?: string; greeting?: string; items?: BriefItem[]; approve?: string; review?: string }

/** The assistant's morning report: what got done overnight, what waits for you, what is next. */
function Brief({ brief }: { brief: BriefData }) {
  const lb = useT()
  const [sent, setSent] = useState(false)
  return (
    <div className="ph-visual br on-dark">
      <div className="br-card">
        <div className="br-head">
          <span className="br-av" aria-hidden="true" />
          <span><b>{brief.title || 'گزارش امروز'}</b><small>دستیار تو · همین حالا</small></span>
        </div>
        {brief.greeting && <p className="br-hi">{brief.greeting}</p>}
        <ul className="br-list">
          {(brief.items || []).map((it, i) => {
            const st = it.status === 'wait' && sent ? 'done' : it.status || 'done'
            const icon = src(it.tool)
            return (
              <li key={it.id || i} className={`br-row is-${st}`}>
                <span className="br-tool">{icon ? <img src={icon} alt="" width={20} height={20} /> : null}</span>
                <span className="br-txt"><span>{it.text}</span><small>{it.time ? `${it.time} · ` : ''}{lb(st === 'done' ? 'common.done' : st === 'wait' ? 'common.waitYou' : 'common.planned')}</small></span>
                {it.status === 'wait' && !sent && (
                  <span className="br-act">
                    <button type="button" className="chip chip-white" onClick={() => setSent(true)}>{brief.approve || 'بفرست'}</button>
                    <button type="button" className="chip">{brief.review || 'اول ببینم'}</button>
                  </span>
                )}
                {st === 'done' && <span className="br-tick" aria-hidden="true">✓</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
