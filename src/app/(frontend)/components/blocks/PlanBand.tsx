'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/personal.css'
import { useState } from 'react'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

/** Closing band led by the price. The yearly switch only reveals the stated discount; no price is computed. */
export default function PlanBand({ block, ctx }: SectionProps) {
  const lb = useT()
  const [yearly, setYearly] = useState(false)
  const items = String(block.items || '').split('\n').map((x) => x.trim()).filter(Boolean)
  const logos = (ctx.ai || []).filter((m) => src(m.logo)).slice(0, 8)
  return (
    <section className="sec s-plan" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="pl-card">
          <div className="pl-main">
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p className="pl-intro">{block.text}</p>}
            <div className="pl-price">
              <span className="pl-from">{block.from}</span>
              <b>{block.price}</b>
              <span className="pl-unit">{block.unit}</span>
            </div>
            <div className="pl-bill" role="radiogroup" aria-label="دوره‌ی پرداخت">
              <button type="button" role="radio" aria-checked={!yearly} onClick={() => setYearly(false)}>{lb('common.monthly')}</button>
              <button type="button" role="radio" aria-checked={yearly} onClick={() => setYearly(true)}>{lb('common.yearly')}</button>
              {yearly && block.yearlyNote && <span className="pl-save" role="status">{block.yearlyNote}</span>}
            </div>
            <div className="pl-ctas">
              {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
              {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
            </div>
          </div>
          <div className="pl-side">
            <ul className="pl-items">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
            {logos.length > 0 && (
              <ul className="pl-logos" aria-label="مدل‌های هوش مصنوعی">
                {logos.map((m) => <li key={m.id} title={m.name}><img src={src(m.logo)} alt={m.name} width={24} height={24} className={m.mono ? 'is-mono' : ''} /></li>)}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
