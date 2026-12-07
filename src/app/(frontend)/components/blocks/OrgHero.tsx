'use client'
import '../../styles/sections/org.css'
import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import type { SectionProps } from '../../lib/data'
import { photoMap } from '../../lib/people'

const MAX = 8 // personal cards shown in the wallet

/**
 * Enterprise hero as a wallet: every person's separate AI subscription is its own card in a fanned stack;
 * on the switch (and once on load) they slide behind one company card, with the organisation's terms under it.
 */
export default function OrgHero({ block, ctx }: SectionProps) {
  const names = String(block.members || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, MAX)
  const rows = String(block.orgLines || '').split('\n').filter(Boolean).map((l) => l.split('|').map((x) => x.trim()))
  const lines = String(block.heading || '').split('\n').filter(Boolean)
  const ph = photoMap(block.people)
  const [merged, setMerged] = useState(false)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reduced()) { setMerged(true); return }
    const id = setTimeout(() => setMerged(true), 3200)
    return () => clearTimeout(id)
  }, [])

  useGSAP(() => {
    if (reduced()) return
    gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.5 } })
      .from('.oh-eyebrow, .oh-h1 > span', { yPercent: 60, opacity: 0, stagger: 0.08 })
      .from('.oh-lead, .oh-ctas', { y: 16, opacity: 0, stagger: 0.07 }, '<0.3')
      .from('.ow-card', { y: 40, opacity: 0, stagger: 0.07, duration: 0.9, clearProps: 'opacity,transform' }, '<0.1')
  }, { scope: root })

  return (
    <section className={`oh${block.asSection ? ' is-section' : ''}`} ref={root} data-enter={block.asSection ? undefined : true}>
      <div className="wrap oh-in">
        <div className="oh-copy">
          {block.eyebrow && <span className="oh-eyebrow">{block.eyebrow}</span>}
          {block.asSection
            ? <h2 className="oh-h1">{lines.map((l, i) => <span key={i}>{l}</span>)}</h2>
            : <h1 className="oh-h1">{lines.map((l, i) => <span key={i}>{l}</span>)}</h1>}
          {block.text && <p className="oh-lead">{block.text}</p>}
          <div className="oh-ctas">
            {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
            {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
          </div>
        </div>

        <div className="oh-vis">
          <div className="oh-switch" role="radiogroup" aria-label="مقایسه">
            <button type="button" role="radio" aria-checked={!merged} onClick={() => setMerged(false)}>{block.beforeLabel}</button>
            <button type="button" role="radio" aria-checked={merged} onClick={() => setMerged(true)}>{block.afterLabel}</button>
          </div>
          <div className={`ow${merged ? ' is-merged' : ''}`} style={{ ['--n' as string]: names.length }} aria-live="polite">
            <div className="ow-stack">
              {/* one card per person: their own subscription */}
              {names.map((n, i) => (
                <div key={i} className="ow-card" style={{ ['--i' as string]: i }} aria-hidden={merged}>
                  {ph[n] ? <img className="oh-init" src={ph[n]} alt="" width={32} height={32} /> : <span className="oh-init">{n.slice(0, 1)}</span>}
                  <span className="ow-c-t"><b>{n}</b><small>{block.billLabel}</small></span>
                  <i className="ow-chip" aria-hidden="true" />
                </div>
              ))}
              {/* the one company card that replaces them */}
              <div className="ow-org" aria-hidden={!merged}>
                <div className="ow-org-top"><span className="oh-org-ic" aria-hidden="true" /><b>{block.orgTitle}</b></div>
                <div className="ow-faces">{names.map((n, i) => ph[n] ? <img key={i} className="oh-init" src={ph[n]} alt="" width={28} height={28} /> : <span key={i} className="oh-init">{n.slice(0, 1)}</span>)}</div>
                <i className="ow-chip" aria-hidden="true" />
              </div>
            </div>
            <dl className="ow-rows" aria-hidden={!merged}>{rows.map(([k, v], i) => <div key={i} style={{ ['--i' as string]: i }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </section>
  )
}
