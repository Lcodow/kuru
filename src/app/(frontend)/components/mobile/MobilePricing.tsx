'use client'
import { useState } from 'react'
import type { SectionProps } from '../../lib/data'
import { useT } from '../../lib/labels'

type Raw = Record<string, unknown> & { features?: { text: string }[] }
type Aud = 'personal' | 'team' | 'enterprise'
const ORDER: Aud[] = ['personal', 'team', 'enterprise']
const PERIODS = [
  { m: 1, label: 'common.monthly', pay: 'pricing.payMonthly', off: 0 },
  { m: 3, label: 'pricing.quarterly', pay: 'pricing.payQuarterly', off: 0 },
  { m: 12, label: 'common.yearly', pay: 'pricing.payYearly', off: 0.1 },
] as const
const fa = (n: number) => n.toLocaleString('fa-IR', { maximumFractionDigits: 2 })
const round = (n: number) => Math.round(n * 100) / 100

/**
 * Phone pricing, built like a native subscription sheet: who it is for (segmented), how often you
 * pay (three chips), then the plans as a radio list. The chosen plan opens in place with what it
 * includes, and one full-width button at the foot always names the chosen plan.
 */
export default function MobilePricing({ block: b, ctx }: SectionProps) {
  const lb = useT()
  const plans = (ctx.plans as unknown as Raw[]).map((p) => ({
    id: String(p.id), name: String(p.name || ''), audience: (p.audience as Aud) || 'personal',
    price: p.price == null ? null : Number(p.price), priceNote: String(p.priceNote || ''),
    cta: String(p.cta || ''), ctaHref: String(p.ctaHref || 'https://app.kuru-bot.com'), includesLabel: String(p.includesLabel || ''),
    features: (p.features || []).map((f) => f.text),
  }))
  const tabsLb: Record<Aud, string> = { personal: String(b.tabPersonal || 'شخصی'), team: String(b.tabTeam || 'تیم'), enterprise: String(b.tabEnterprise || 'سازمان') }
  const soon = (b.soon || {}) as { tabs?: string[]; title?: string; text?: string; label?: string; href?: string }
  const tabs = ORDER.filter((a) => plans.some((p) => p.audience === a) || soon.tabs?.includes(a))
  const [aud, setAud] = useState<Aud>(tabs[0] || 'personal')
  const [per, setPer] = useState(0)
  const list = plans.filter((p) => p.audience === aud)
  const [pick, setPick] = useState<string | null>(null)
  const chosen = list.find((p) => p.id === pick) || list[1] || list[0]
  const P = PERIODS[per]
  const isSoon = !!soon.tabs?.includes(aud)
  const unit = String(b.unit || '')

  return (
    <section className="mph-sec is-bare mpr" id="pricing">
      <div className="mph-copy">
        <h2>{String(b.heading || '')}</h2>
        {b.subheading && <p>{String(b.subheading)}</p>}
      </div>

      {tabs.length > 1 && (
        <div className="mpr-seg" role="tablist" aria-label="نوع پلن">
          {tabs.map((a) => (
            <button key={a} type="button" role="tab" aria-selected={aud === a} onClick={() => { setAud(a); setPick(null) }}>{tabsLb[a]}</button>
          ))}
        </div>
      )}

      {isSoon ? (
        <div className="mpr-soon">
          {soon.title && <h3>{soon.title}</h3>}
          {soon.text && <p>{soon.text}</p>}
          {soon.label && <a className="btn btn-white btn-lg" href={soon.href || '#'}>{soon.label}</a>}
        </div>
      ) : (<>
        <div className="mpr-per" role="radiogroup" aria-label="دوره‌ی پرداخت">
          {PERIODS.map((x, k) => (
            <button key={x.m} type="button" role="radio" aria-checked={per === k} onClick={() => setPer(k)}>
              {lb(x.label)}{x.off > 0 && <em>{lb('pricing.off', { n: fa(x.off * 100) })}</em>}
            </button>
          ))}
        </div>

        <ul className="mpr-list" role="radiogroup" aria-label={String(b.heading || '')}>
          {list.map((p, i) => {
            const on = p.id === chosen?.id
            const price = p.price == null ? null : round(p.price * (1 - P.off))
            return (
              <li key={p.id} className={on ? 'is-on' : ''}>
                <button type="button" role="radio" aria-checked={on} className="mpr-row" onClick={() => setPick(p.id)}>
                  <span className="mpr-dot" aria-hidden="true" />
                  <span className="mpr-name">{p.name}{i === 1 && <small>{lb('pricing.pick')}</small>}</span>
                  <span className="mpr-price">
                    {price != null ? <><b>{fa(price)}</b><span>{unit}</span></> : <b className="is-note">{p.priceNote}</b>}
                  </span>
                </button>
                {on && (
                  <div className="mpr-more">
                    {price != null && P.m > 1 && (
                      <p className="mpr-total">{lb('pricing.payable')} {P.m === 12 ? lb('pricing.forYear') : lb('pricing.forQuarter')}: <b>{fa(round(price * P.m))} {lb('pricing.million')}</b></p>
                    )}
                    {p.features.length > 0 && <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        {chosen && <a className="btn btn-white btn-lg mpr-cta" href={chosen.ctaHref}>{chosen.cta}</a>}
      </>)}
    </section>
  )
}
