'use client'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'
import { Lead } from './Phone'

type Raw = Record<string, unknown>

/**
 * Phone gallery slide: the teammates work inside your apps. A matrix of real app logos (Digikala,
 * Snappfood, Gmail, …) drifts row by row inside a soft mask. Logos come from the integrations
 * collection plus the pricing block's brands; the heading is the pricing block's apps heading.
 */
export default function MobileTools({ block: b, ctx }: SectionProps & { tiles?: boolean }) {
  const apps = [
    ...((b.voiceBrands || []) as { name: string; logo: string }[]).map((x) => ({ name: x.name, logo: x.logo })),
    ...(ctx.integrations as unknown as Raw[]).filter((a) => a.inStrip !== false).map((a) => ({ name: String(a.name || ''), logo: src(a.logo) })),
  ].filter((a) => a.logo)
  if (!apps.length) return null
  const ROWS = 5
  const row = (r: number) => Array.from({ length: apps.length }, (_, k) => apps[(k * 5 + r * 3) % apps.length])
  return (
    <div className="mhl-tile" role="group" aria-roledescription="slide">
      <article className="mph-sec is-bare mfx-tile mtools">
        <div className="mph-copy"><h3>{String(b.mAppsHeading || b.appsHeading || '')}</h3>{b.mAppsText && <Lead text={String(b.mAppsText)} />}</div>
        <div className="mph-bare bx mtx-box"><div className="mtx" aria-label={apps.map((a) => a.name).join('، ')} role="img">
          {Array.from({ length: ROWS }, (_, r) => {
            const items = row(r)
            return (
              <div key={r} className={`mtx-row${r % 2 ? ' is-rev' : ''}`} style={{ ['--d' as string]: `${28 + r * 4}s` }} aria-hidden="true">
                {[...items, ...items].map((a, k) => <span key={k} className="mtx-ic"><img loading="lazy" decoding="async" src={a.logo} alt="" width={32} height={32} /></span>)}
              </div>
            )
          })}
        </div></div>
      </article>
    </div>
  )
}
