'use client'
import { useEffect, useRef, useState } from 'react'
import type { SectionProps } from '../../lib/data'
import DeviceButton, { useDevice } from '../download/DeviceButton'
import { Lead } from './Phone'

type BIP = Event & { prompt(): Promise<void> }

/**
 * The phone page's install sheet (no section of its own): any «#download» link (hero, floating dock,
 * pricing) opens it, with the store button for this phone, «add to home screen» and share.
 */
export default function MobileInstall({ block }: SectionProps) {
  const os = useDevice()
  const [bip, setBip] = useState<BIP | null>(null)
  const [installed, setInstalled] = useState(false)
  const [hint, setHint] = useState(false)
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setInstalled(matchMedia('(display-mode: standalone)').matches)
    const on = (e: Event) => { e.preventDefault(); setBip(e as BIP) }
    window.addEventListener('beforeinstallprompt', on)
    // every «#download» link on the page opens the sheet
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#download"],a[href="/#download"]')
      if (!a || sheet.current?.contains(a)) return
      e.preventDefault(); setOpen(true)
    }
    document.addEventListener('click', click)
    if (location.hash === '#download') setOpen(true)
    return () => { window.removeEventListener('beforeinstallprompt', on); document.removeEventListener('click', click) }
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    sheet.current?.querySelector<HTMLElement>('a,button')?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', key)
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', key); prev?.focus() }
  }, [open])

  const install = async () => {
    if (bip) { await bip.prompt(); setBip(null); return }
    setHint((h) => !h)
  }
  const share = async () => {
    const data = { title: document.title, text: String(block.shareText || ''), url: location.origin }
    try {
      if (navigator.share) { await navigator.share(data); return }
      await navigator.clipboard.writeText(data.url)
      setCopied(true); setTimeout(() => setCopied(false), 2200)
    } catch { /* closed the sheet */ }
  }
  const canInstall = !installed && (bip || os === 'ios')
  const shareBtn = (
    <button type="button" className="mev-share" onClick={share}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" /></svg>
      {copied ? block.copied : block.share}
    </button>
  )

  return (
    <>
      <div className={`mev-scrim ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div ref={sheet} className={`mev-sheet ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label={block.sheetTitle || block.heading} inert={!open}>
        <span className="mev-grab" aria-hidden="true" />
        <span className="mev-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="/brand/icon.png" alt="" width={72} height={72} /></span>
        <h3>{block.sheetTitle}</h3>
        <div className="minst-btns mev-btns">
          <DeviceButton label={block.store} href={block.storeHref && block.storeHref !== '#download' ? block.storeHref : '#'} className="btn btn-white btn-lg" />
          {canInstall && <button type="button" className="btn btn-dark btn-lg" onClick={install} aria-expanded={os === 'ios' && !bip ? hint : undefined}>{block.install}</button>}
          {hint && <p className="minst-hint">{block.iosHint}</p>}
        </div>
        {shareBtn}
        <button type="button" className="mev-close" onClick={() => setOpen(false)} aria-label="بستن">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </>
  )
}
