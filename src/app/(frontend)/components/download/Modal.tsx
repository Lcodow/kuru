'use client'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { gsap, reduced } from '../../lib/gsap'
import { OsIcon } from './icons'
import type { Platform } from '../blocks/Download'

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'

export default function DownloadModal({ title, platforms, soonLabel, version, onClose }: {
  title: string; platforms: Platform[]; soonLabel: string; version: string; onClose: () => void
}) {
  const back = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closing = useRef(false)

  const close = () => {
    if (closing.current) return
    closing.current = true
    if (reduced()) return onClose()
    const sheet = window.matchMedia('(max-width: 640px)').matches
    gsap.timeline({ onComplete: onClose })
      .to(panel.current, sheet ? { yPercent: 100, duration: 0.3, ease: 'power2.in' } : { scale: 0.96, opacity: 0, duration: 0.2, ease: 'power2.in' })
      .to(back.current, { opacity: 0, duration: 0.2 }, '<0.05')
  }

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    const sbw = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    if (sbw) document.body.style.paddingInlineEnd = `${sbw}px`

    const p = panel.current!
    p.querySelector<HTMLElement>('.dlm-close')?.focus()
    if (!reduced()) {
      const sheet = window.matchMedia('(max-width: 640px)').matches
      gsap.fromTo(back.current, { opacity: 0 }, { opacity: 1, duration: 0.25 })
      if (sheet) gsap.fromTo(p, { yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: 'expo.out' })
      else gsap.fromTo(p, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'expo.out' })
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close() }
      if (e.key !== 'Tab') return
      const f = Array.from(p.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = prevOverflow
      document.body.style.paddingInlineEnd = ''
      prevFocus?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(
    <div className="s-download dlm-back" ref={back} onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="dlm" ref={panel} role="dialog" aria-modal="true" aria-labelledby="dlm-title" dir="rtl">
        <div className="dlm-head">
          <h3 id="dlm-title">{title}</h3>
          <button type="button" className="dlm-close" onClick={close} aria-label="بستن">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="dlm-body">
          {platforms.map((p) => (
            <section key={p.os + p.name} className="dlm-group" aria-label={p.name}>
              <div className="dlm-gh"><OsIcon os={p.os} size={20} /><b>{p.name}</b>{version && <span className="latin muted">{version}</span>}</div>
              <ul>
                {(p.variants || []).map((v) => (
                  <li key={v.label}>
                    {v.soon || !v.href ? (
                      <div className="dlm-row is-soon" aria-disabled="true">
                        <span><b className="latin">{v.label}</b>{v.note && <small>{v.note}</small>}</span>
                        <em className="chip">{soonLabel}</em>
                      </div>
                    ) : (
                      <a className="dlm-row" href={v.href} download>
                        <span><b className="latin">{v.label}</b>{v.note && <small>{v.note}</small>}</span>

                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
