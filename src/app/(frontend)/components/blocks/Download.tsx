'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/download.css'
import { useEffect, useRef, useState } from 'react'
import type { SectionProps } from '../../lib/data'
import { gsap, reduced } from '../../lib/gsap'
import { detect, type Arch } from '../download/detect'
import DownloadModal from '../download/Modal'
import DeviceButton from '../download/DeviceButton'

export type Variant = { label: string; note?: string | null; href?: string | null; arch?: string | null; soon?: boolean | null }
export type Platform = { os: string; name: string; note?: string | null; variants?: Variant[] | null }

const pickVariant = (p: Platform, arch: Arch) => {
  const vs = p.variants || []
  return (arch && vs.find((v) => v.arch === arch)) || vs.find((v) => !v.soon && v.href) || vs[0]
}

export default function Download({ block }: SectionProps) {
  const lb = useT()
  const b = block as Record<string, unknown>
  const platforms = ((b.platforms as Platform[]) || []).filter((p) => p && p.os)
  const t = (k: string, d = '') => String(b[k] || d)
  const [os, setOs] = useState('mac')
  const [arch, setArch] = useState<Arch>(null)
  const [open, setOpen] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let live = true
    detect().then((d) => {
      if (!live) return
      if (d.os !== 'mac' && card.current && !reduced()) {
        gsap.fromTo(card.current.querySelectorAll('.dl-main-in'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
      }
      setOs(d.os); setArch(d.arch)
    })
    return () => { live = false }
  }, [])

  const primary = platforms.find((p) => p.os === os) || platforms[0]
  const pv = primary ? pickVariant(primary, arch) : undefined
  const soon = !pv || pv.soon || !pv.href
  const version = t('version')

  return (
    <section className="sec s-download" id="download">
      <div className="wrap dl-grid" ref={card}>
        <div className="dl-copy">
          <h2>{t('heading')}</h2>
          {!!b.text && <p className="muted">{t('text')}</p>}
        </div>
        <div className="dl-cta">
          <span ref={opener as never} style={{ display: 'contents' }}>
            <DeviceButton label={t('buttonLabel', 'دانلود کورو | نسخه‌ی {device}')} className="btn btn-white btn-lg dl-btn" onClick={() => setOpen(true)} />
          </span>
          {primary && <small className="dl-hint">{primary.name}{pv?.label ? ` · ${pv.label}` : ''}{version ? ` · ${lb('pricing.version', { v: version })}` : ''}</small>}
        </div>
      </div>
      {open && (
        <DownloadModal title={t('modalTitle', 'همه‌ی دستگاه‌ها')} platforms={primary ? [primary, ...platforms.filter((x) => x !== primary)] : platforms} soonLabel={t('soonLabel', 'به‌زودی')} version={version} onClose={() => setOpen(false)} />
      )}
    </section>
  )
}
