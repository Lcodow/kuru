'use client'
import { useEffect, useRef, useState } from 'react'
import { useT } from '../../lib/labels'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import DeviceButton from '../download/DeviceButton'
import { Lead } from './Phone'
import type { SectionProps, ClientBot } from '../../lib/data'
import Dock from './Dock'
import '../../styles/sections/jobs.css'
import JobsClient from '../jobs/JobsClient'
import { jobsUi } from '../jobs/ui'

const buzz = (p: number | number[]) => { try { navigator.vibrate?.(p) } catch { /* not supported */ } }

/**
 * Phone hero. An iPhone showing the visitor's own lock screen (their time, the Persian date); the
 * teammates' notifications (Payload → هم‌تیمی‌ها → وضعیت) arrive one by one. When the last one lands the
 * camera pulls back and a liquid-glass panel rises over the phone's lower third with the headline and the download button.
 * Tapping a notification opens that teammate's live chat, full screen.
 */
export default function MobileHero({ block, ctx }: SectionProps) {
  const lb = useT()
  const bots: ClientBot[] = ctx.bots.filter((b) => b.inHero)
  const root = useRef<HTMLElement>(null)
  const phone = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState<Date | null>(null)
  const [count, setCount] = useState(0)
  const [out, setOut] = useState(false)
  const [open, setOpen] = useState<ClientBot['id'] | null>(null)
  const max = Math.min(3, bots.length)

  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  // notifications arrive one by one; after the last, pull back
  useEffect(() => {
    if (count >= max) { const t = setTimeout(() => setOut(true), 600); return () => clearTimeout(t) }
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 700 : 1100)
    return () => clearTimeout(t)
  }, [count, max])
  // a visitor who starts scrolling does not wait for the story
  useEffect(() => {
    const go = () => setOut(true)
    addEventListener('scroll', go, { once: true, passive: true })
    return () => removeEventListener('scroll', go)
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('m-locked', open !== null)
    if (open === null) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null) }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  useGSAP(() => {
    if (reduced()) { setOut(true); return }
    // close-up: the framed phone fills the display edge to edge, its top at the top
    const el = phone.current
    // close-up: the screen alone fills the display (bezel and frame off-screen and hidden)
    if (el) {
      const scale = (innerWidth * 1.06) / (el.offsetWidth * 0.896)
      gsap.set(el, { scale, y: -el.offsetTop - el.offsetHeight * 0.023 * scale - 2, transformOrigin: '50% 0%' })
      gsap.set(el.querySelector('.mlock-frame'), { opacity: 0 })
    }
  }, { scope: root })
  useGSAP(() => {
    if (!out || reduced()) return
    gsap.timeline()
      .to(phone.current, { scale: 1, y: 0, duration: 1.6, ease: 'expo.inOut' })
      .to('.mlock-frame', { opacity: 1, duration: 1.3, ease: 'power1.inOut' }, 0.25)
      .from('.mlock-glass', { yPercent: 40, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.8)
      .from('.mlock-glass > *', { y: 14, opacity: 0, stagger: 0.07, duration: 0.8, ease: 'expo.out' }, 0.95)
  }, { scope: root, dependencies: [out] })

  const time = now ? new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(now) : ' '
  const date = now ? new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long' }).format(now) : ' '
  const label = block.primary?.label || ''
  const href = block.primary?.href || 'https://app.kuru-bot.com'
  const shown = bots.slice(0, count).reverse()

  return (
    <>
      <section className={`mlock ${out ? 'is-out' : ''}`} id="m-hero" ref={root}>
        <div className="mlock-aura" aria-hidden="true"><i /><i /><i /></div>
        <div className="mlock-phone" ref={phone}>
          <span className="mlock-frame" aria-hidden="true" />
          <div className="mlock-screen">
            <div className="mlock-top">
              <p className="mlock-date" suppressHydrationWarning>{date}</p>
              <p className="mlock-clock" suppressHydrationWarning aria-hidden="true">{time}</p>
            </div>
            <ol className="mlock-notes" aria-live="polite">
              {shown.map((b) => (
                <li key={b.id} style={{ ['--bot' as string]: b.tint }}>
                  <button type="button" className="mlock-note" onClick={() => { buzz(10); setOpen(b.id) }}>
                    <img src={b.avatar} alt="" width={40} height={40} />
                    <span className="mlock-note-tx">
                      <span className="mlock-note-hd"><b>{b.name}</b><small>{lb('mobile.now')}</small></span>
                      <span>{b.status}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mlock-glass">
          <h1 className="mlock-h1">{block.before} <span>{block.brand}</span></h1>
          <Lead className="mlock-lead" text={block.mobileText || block.text} />
          {label && <DeviceButton label={label} href={href} className="btn btn-white btn-lg" />}
        </div>
      </section>

      {open !== null && (
        <div className="mlock-sheet s-jobs" role="dialog" aria-modal="true" aria-label={lb('mobile.chatWith')}>
          <button type="button" className="mlock-close" onClick={() => setOpen(null)} aria-label="بستن">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <JobsClient bots={bots} ui={jobsUi(block.chat || {})} phoneOnly initial={Math.max(0, bots.findIndex((b) => b.id === open))} />
        </div>
      )}
      {label && <Dock label={label} href={href} watch="m-hero" />}
    </>
  )
}
