'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import { poseUrl, characterOf } from '../../lib/poses'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import { Lead } from './Phone'

type Area = { id?: string; title: string; character?: string; tint?: string; ask: string; results?: string; before?: string; yourPart?: string }

/**
 * Phone life areas: a deck of cards that stack as the page scrolls, one per part of life, each in its
 * teammate's colour. A card tells one small story: how it used to go, what you say now, the teammate's
 * report (a notification, so the teammate is its round avatar), and the one thing left for you.
 * The full figure stands only in the card's coloured head, outside the notification.
 */
export default function MobileLife({ block, ctx }: SectionProps) {
  const lb = useT()
  const areas: Area[] = (block.areas || []).slice(0, 8)
  const deck = useRef<HTMLOListElement>(null)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const el = deck.current; if (!el) return
    const on = () => { const c = el.firstElementChild as HTMLElement | null; if (c) setAt(Math.round(Math.abs(el.scrollLeft) / (c.offsetWidth + 12))) }
    el.addEventListener('scroll', on, { passive: true }); return () => el.removeEventListener('scroll', on)
  }, [])
  const go = (k: number) => { const el = deck.current, c = el?.children[k] as HTMLElement | undefined; if (el && c) el.scrollTo({ left: c.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingInlineStart), behavior: 'smooth' }) }
  if (!areas.length) return null
  const avatarOf = (c?: string) => {
    const b = (ctx.bots || []).find((x: { avatar?: unknown }) => characterOf(src(x.avatar)) === c)
    return b ? src((b as { avatar?: unknown }).avatar) : poseUrl(c, 'idle-standing')
  }
  const heading = block.mHeading || block.heading
  return (
    <section className="mph-sec is-bare mlife3" id={block.anchor || undefined}>
      <div className="mph-copy">
        <h2>{heading}</h2>
        <Lead text={block.mText || block.text} />
      </div>
      <ol ref={deck} className="ml3-deck" style={{ ['--n' as string]: areas.length }}>
        {areas.map((a, i) => {
          const results = (a.results || '').split('\n').filter(Boolean)
          return (
            <li key={a.id || i} className="ml3-card" style={{ ['--i' as string]: i, ...(a.tint ? { ['--bot' as string]: a.tint } : {}) }}>
              <div className="ml3-head">
                <h3>{a.title}</h3>
                {a.character && <img className="ml3-fig" src={poseUrl(a.character, 'present')} alt="" width={512} height={512} loading="lazy" />}
              </div>
              <div className="ml3-body">
                {a.before && <p className="ml3-before"><small>{block.beforeLabel || 'قبلاً'}</small>{a.before}</p>}
                <p className="ml3-ask"><small>{block.afterLabel || lb('common.youSay')}</small>«{a.ask}»</p>
                <div className="ml3-note">
                  <span className="ml3-av" style={{ backgroundImage: `url(${avatarOf(a.character)})` }} aria-hidden="true" />
                  <ul>{results.map((r, j) => <li key={j}>{r}</li>)}</ul>
                </div>
                {a.yourPart && <p className="ml3-you"><small>{block.yourLabel || 'سهم تو'}</small>{a.yourPart}</p>}
              </div>
            </li>
          )
        })}
      </ol>
      <div className="ml3-dots">{areas.map((a, k) => <button key={k} type="button" aria-label={a.title} aria-current={k === at} onClick={() => go(k)} />)}</div>
    </section>
  )
}
