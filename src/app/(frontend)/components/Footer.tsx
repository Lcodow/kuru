'use client'
import Link from 'next/link'
import { useT } from '../lib/labels'
import '../styles/sections/footer.css'
import TrustBadges from './legal/TrustBadges'
import Logo from './Logo'

type Link = { label?: string | null; href?: string | null; id?: string | null }
type Net = 'x' | 'instagram' | 'telegram' | 'linkedin' | 'github'
export type FooterData = {
  cta?: { show?: boolean | null; avatars?: { image?: unknown; role?: string | null; id?: string | null }[] | null; heading?: string | null; text?: string | null; primary?: Link | null; secondary?: Link | null } | null
  logoAlt?: string | null
  columns?: { title: string; id?: string | null; links?: Link[] | null }[] | null
  copyright?: string | null
  language?: string | null
  socials?: { network: Net; href: string; id?: string | null }[] | null
}


export const ICONS: Record<Net, { name: string; d: string }> = {
  x: { name: 'X', d: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.3l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z' },
  instagram: { name: 'Instagram', d: 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.9-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 2c-2.7 0-3.1 0-4.1.1C3.6 2.3 2.3 3.6 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.2 4.3 1.5 5.6 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c4.3-.2 5.6-1.5 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.2-4.3-1.5-5.6-5.8-5.8C15.1 2 14.7 2 12 2Zm0 1.8c2.7 0 3 0 4 .1 3 .1 4 1.1 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 3-1.1 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-3-.1-4-1.1-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5 5 4 8 3.9c1-.1 1.3-.1 4-.1Z' },
  telegram: { name: 'Telegram', d: 'M21.9 4.3 18.8 19c-.2 1-.8 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-7.9c.4-.3-.1-.5-.6-.2L6.8 13l-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z' },
  linkedin: { name: 'LinkedIn', d: 'M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5S12.8 13 12.8 14.3V19h-3V9.5h2.8v1.3h.1c.4-.7 1.4-1.5 2.8-1.5 3 0 3.5 2 3.5 4.5V19Z' },
  github: { name: 'GitHub', d: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z' },
}

export default function Footer({ data }: { data: FooterData }) {
  const lb = useT()
  const socials = (data.socials ?? []).filter((s) => ICONS[s.network])
  return (
    <footer className="s-footer">
      <div className="wrap ft2">
        <div className="ft2-brand">
          <Link href="/" className="ft2-logo" aria-label={data.logoAlt ?? 'کورو'}><Logo height={28} title={data.logoAlt ?? 'کورو'} /></Link>
          <p>{lb('common.footerTagline')}</p>
          {socials.length > 0 && (
            <ul className="ft2-soc">
              {socials.map((s, i) => (
                <li key={s.id ?? i}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={ICONS[s.network].name}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d={ICONS[s.network].d} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav className="ft2-cols" aria-label="پیوندهای پایین صفحه">
          {(data.columns ?? []).map((c, i) => (
            <div key={c.id ?? i}>
              <h3>{c.title}</h3>
              <ul>{(c.links ?? []).map((l, j) => <li key={l.id ?? j}><a href={l.href ?? '#'}>{l.label}</a></li>)}</ul>
            </div>
          ))}
        </nav>
        <TrustBadges />
        <div className="ft2-bottom">
          <small>{data.copyright}</small>
          {data.language && <small>{data.language}</small>}
        </div>
      </div>
    </footer>
  )
}
