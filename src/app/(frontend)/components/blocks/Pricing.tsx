import '../../styles/sections/pricing.css'
import type { SectionProps } from '../../lib/data'
import { src } from '../../lib/data'
import VoiceStrip from '../pricing/VoiceStrip'
import PlanSwitcher, { type ClientPlan } from '../pricing/PlanSwitcher'

type Raw = Record<string, unknown> & { features?: { text: string }[] }

export default function Pricing({ block: b, ctx }: SectionProps) {
  const apps = (ctx.integrations as unknown as Raw[])
    .filter((a) => a.inStrip !== false)
    .map((a) => ({ name: String(a.name || ''), logo: src(a.logo) }))
    .filter((a) => a.logo)

  const plans: ClientPlan[] = (ctx.plans as unknown as Raw[]).map((p) => ({
    id: String(p.id), name: String(p.name || ''), audience: (p.audience as ClientPlan['audience']) || 'personal',
    price: p.price == null ? null : Number(p.price), priceNote: String(p.priceNote || ''), billing: String(p.billing || ''),
    cta: String(p.cta || ''), ctaHref: String(p.ctaHref || 'https://app.kuru-bot.com'), includesLabel: String(p.includesLabel || ''),
    features: (p.features || []).map((f) => f.text),
  }))

  const labels = {
    tabs: { personal: String(b.tabPersonal || 'شخصی'), team: String(b.tabTeam || 'تیم'), enterprise: String(b.tabEnterprise || 'سازمان') },
    unit: String(b.unit || ''),
    soon: { tabs: (b.soon?.tabs || []) as string[], eyebrow: String(b.soon?.eyebrow || ''), title: String(b.soon?.title || ''), text: String(b.soon?.text || ''), label: String(b.soon?.label || ''), href: String(b.soon?.href || '') },
    bar: { figure: src(b.bar?.figure), text: String(b.bar?.text || ''), muted: String(b.bar?.muted || ''), label: String(b.bar?.label || ''), href: String(b.bar?.href || '') },
  }

  return (
    <section className="sec s-pricing">
      <div className="wrap">
        <VoiceStrip avatar={src(b.voiceAvatar)} label={String(b.voiceLabel || '')} listening={String(b.listeningText || '')} heading={String(b.appsHeading || '')} apps={apps} lines={(b.voiceLines || []).map((l: { text: string; who?: string }) => ({ text: l.text, who: l.who || '' }))} brands={(b.voiceBrands || []).map((x: { name: string; logo: string }) => ({ name: x.name, logo: x.logo }))} bots={ctx.bots.map((x) => ({ name: x.name, avatar: x.avatar, tint: x.tint }))} />
        <div id="pricing" className="pr-main">
          <div className="pr-head">
            <h2>{String(b.heading || '')}</h2>
            {b.subheading && <p>{String(b.subheading)}</p>}
          </div>
          <PlanSwitcher plans={plans} labels={labels} />
        </div>
      </div>
    </section>
  )
}
