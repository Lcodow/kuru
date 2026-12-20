'use client'
import Link from 'next/link'
import { useT } from '../../lib/labels'
import TrustBadges from '../legal/TrustBadges'
import Logo from '../Logo'
import { ICONS, type FooterData } from '../Footer'

/** Desktop-only sections and the phone section that stands in for them. */
const PHONE_ANCHOR: Record<string, string> = { '/#jobs': '/#ask' }

/** Phone footer: brand and socials, then each link column as a collapsible row instead of a long list. */
export default function MobileFooter({ data }: { data: FooterData }) {
  const lb = useT()
  const socials = (data.socials ?? []).filter((s) => ICONS[s.network])
  return (
    <footer className="mf">
      <Link href="/" className="mf-logo" aria-label={data.logoAlt ?? 'کورو'}><Logo height={26} title={data.logoAlt ?? 'کورو'} /></Link>
      <p className="mf-tag">{lb('common.footerTagline')}</p>
      {socials.length > 0 && (
        <ul className="mf-soc">
          {socials.map((s, i) => (
            <li key={s.id ?? i}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={ICONS[s.network].name}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d={ICONS[s.network].d} /></svg>
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mf-cols">
        {(data.columns ?? []).map((c, i, all) => (
          // the brand's own column (the last one) starts open
          <details key={c.id ?? i} open={i === all.length - 1}>
            <summary>{c.title}</summary>
            <ul>{(c.links ?? []).map((l, k) => <li key={l.id ?? k}><a href={PHONE_ANCHOR[l.href || ''] || l.href || '#'}>{l.label}</a></li>)}</ul>
          </details>
        ))}
      </div>
      <TrustBadges />
      <div className="mf-base">
        <small>{data.copyright}</small>
      </div>
    </footer>
  )
}
