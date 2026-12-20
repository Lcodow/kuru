'use client'
import { useT } from '../../lib/labels'

/**
 * Trust seals in the footer. Values come from env (no database):
 * NEXT_PUBLIC_ENAMAD_ID + NEXT_PUBLIC_ENAMAD_CODE (from the eNamad panel's badge code),
 * NEXT_PUBLIC_SENFI_HREF + NEXT_PUBLIC_SENFI_IMG (the guild-organisation badge link and image).
 */
const ENAMAD_ID = process.env.NEXT_PUBLIC_ENAMAD_ID || '61870077'
const ENAMAD_CODE = process.env.NEXT_PUBLIC_ENAMAD_CODE || ''
const SENFI_HREF = process.env.NEXT_PUBLIC_SENFI_HREF || ''
const SENFI_IMG = process.env.NEXT_PUBLIC_SENFI_IMG || ''

export default function TrustBadges() {
  const lb = useT()
  const q = `id=${ENAMAD_ID}&Code=${ENAMAD_CODE}`
  return (
    <ul className="trust">
      {ENAMAD_CODE && (
        <li>
          <a referrerPolicy="origin" target="_blank" rel="noopener" href={`https://trustseal.enamad.ir/?${q}`} aria-label={lb('common.trustEnamad')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img referrerPolicy="origin" src={`https://trustseal.enamad.ir/logo.aspx?${q}`} alt={lb('common.trustEnamad')} style={{ cursor: 'pointer' }} data-code={ENAMAD_CODE} />
          </a>
        </li>
      )}
      {SENFI_HREF && SENFI_IMG && (
        <li>
          <a target="_blank" rel="noopener" href={SENFI_HREF} aria-label={lb('common.trustSenfi')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SENFI_IMG} alt={lb('common.trustSenfi')} />
          </a>
        </li>
      )}
    </ul>
  )
}
