'use client'
import { useT } from '../../lib/labels'
import { useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'

export type Audience = 'personal' | 'team' | 'enterprise'
export type ClientPlan = {
  id: string; name: string; audience: Audience; price: number | null; priceNote: string; billing: string
  cta: string; ctaHref: string; includesLabel: string; features: string[]
}
type Labels = {
  tabs: Record<Audience, string>; unit: string
  soon: { tabs: string[]; eyebrow: string; title: string; text: string; label: string; href: string }
  bar: { figure: string; text: string; muted: string; label: string; href: string }
}

const fa = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 2 })
const ORDER: Audience[] = ['personal', 'team', 'enterprise']
// billing periods; yearly gets 10% off
const PERIODS = [
  { m: 1, label: 'common.monthly', pay: 'pricing.payMonthly', off: 0 },
  { m: 3, label: 'pricing.quarterly', pay: 'pricing.payQuarterly', off: 0 },
  { m: 12, label: 'common.yearly', pay: 'pricing.payYearly', off: 0.1 },
] as const
const round = (n: number) => Math.round(n * 100) / 100

export default function PlanSwitcher({ plans, labels }: { plans: ClientPlan[]; labels: Labels }) {
  const lb = useT()
  const tabs = ORDER.filter((a) => plans.some((p) => p.audience === a) || labels.soon.tabs.includes(a))
  const [aud, setAud] = useState<Audience>(tabs[0] || 'personal')
  const [per, setPer] = useState(0)
  const P = PERIODS[per]
  const grid = useRef<HTMLDivElement>(null)
  const list = plans.filter((p) => p.audience === aud)
  const isSoon = labels.soon.tabs.includes(aud)

  useGSAP(() => {
    if (reduced() || !grid.current) return
    gsap.fromTo(grid.current.children, { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' })
  }, { dependencies: [aud], scope: grid })

  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.indexOf(aud)
    // RTL: the next tab sits to the left
    const step = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = tabs[(i + step + tabs.length) % tabs.length]
    setAud(next)
    ;(e.currentTarget.querySelector(`[data-a="${next}"]`) as HTMLButtonElement | null)?.focus()
  }

  return (
    <>
      <div className="pr-ctrl">
      {tabs.length > 1 && (
        <div className="pr-seg" role="tablist" aria-label="نوع پلن" onKeyDown={onKey}>
          {tabs.map((a) => (
            <button key={a} data-a={a} role="tab" aria-selected={aud === a} tabIndex={aud === a ? 0 : -1} onClick={() => setAud(a)}>
              {labels.tabs[a]}
            </button>
          ))}
        </div>
      )}
      {!isSoon && <div className="pr-per" role="radiogroup" aria-label="دوره‌ی پرداخت">
        {PERIODS.map((x, k) => (
          <button key={x.m} role="radio" aria-checked={per === k} onClick={() => setPer(k)}>
            {lb(x.label)}
          </button>
        ))}
      </div>}
      </div>
      {isSoon ? (
        <div className="pr-soon" role="tabpanel">
          <span className="pr-soon-av" aria-hidden="true" />
          {labels.soon.eyebrow && <span className="pr-soon-tag">{labels.soon.eyebrow}</span>}
          {labels.soon.title && <h3>{labels.soon.title}</h3>}
          {labels.soon.text && <p>{labels.soon.text}</p>}
          {labels.soon.label && <a className="btn btn-white" href={labels.soon.href || '#'}>{labels.soon.label}</a>}
        </div>
      ) : (
      <div className="pr-grid" ref={grid} role="tabpanel">
        {list.map((p, i) => (
          <article key={p.id} className={`pr-card${i === 1 ? ' is-pick' : ''}`}>
            {i === 1 && <span className="pr-pick">{lb('pricing.pick')}</span>}
            <h3>{p.name}</h3>
            <div className="pr-price">
              {p.price != null
                ? <><span className="pr-num"><b>{fa(round(p.price * (1 - P.off)))}</b>{P.off > 0 && <span className="pr-off"><s>{fa(p.price)}</s><em>{lb('pricing.off', { n: fa(P.off * 100) })}</em></span>}</span><span>{labels.unit}</span></>
                : <b className="is-note">{p.priceNote}</b>}
            </div>
            {p.billing && <p className="pr-billing">{p.billing.replace(lb('pricing.payMonthly'), lb(P.pay))}</p>}
            {p.price != null && P.m > 1 && (
              <div className="pr-total">
                <span>{lb('pricing.payable')} {P.m === 12 ? lb('pricing.forYear') : lb('pricing.forQuarter')}</span>
                <b>{fa(round(p.price * (1 - P.off) * P.m))} <small>{lb('pricing.million')}</small></b>
                {P.off > 0 && <em>{lb('pricing.saving', { n: fa(round(p.price * P.off * P.m)) })}</em>}
              </div>
            )}
            <a className={`pr-cta${i === 1 ? ' is-main' : ''}`} href={p.ctaHref}>
              <span>{p.cta}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            {p.features.length > 0 && (
              <div className="pr-inc">
                {p.includesLabel && <p>{p.includesLabel}</p>}
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            )}
          </article>
        ))}
      </div>
      )}
      {labels.bar.text && (
        <div className="pr-bar">
          {labels.bar.figure
            ? <img className="pr-bar-fig" src={labels.bar.figure} alt="" width={64} height={64} loading="lazy" decoding="async" />
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></svg>}
          <p>{labels.bar.text} {labels.bar.muted && <span>{labels.bar.muted}</span>}</p>
          {labels.bar.label && <a className="pr-bar-btn" href={labels.bar.href || '#'}>{labels.bar.label}</a>}
        </div>
      )}
    </>
  )
}
