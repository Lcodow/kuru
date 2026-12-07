'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/personal.css'
import type React from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import type { SectionProps } from '../../lib/data'
import { src } from '../../lib/media'

type Note = { id?: string; text: string; time?: string; ask?: string; done?: string }
type Float = { id?: string; title: string; text: string; tool?: unknown }

const STACK_AFTER = 5000 // ms the notifications stay open before they collapse into a stack
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Lock-screen time in the visitor's own time zone and calendar (fa-IR → Persian digits, Solar Hijri). */
function useNow() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    let t: ReturnType<typeof setTimeout>
    const tick = () => { const d = new Date(); setNow(d); t = setTimeout(tick, 60000 - (d.getSeconds() * 1000 + d.getMilliseconds()) + 50) }
    t = setTimeout(tick, 60000 - (new Date().getSeconds() * 1000) + 50)
    return () => clearTimeout(t)
  }, [])
  if (!now) return null
  const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
  const p = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }).formatToParts(now)
  const g = (k: string) => p.find((x) => x.type === k)?.value || ''
  return { clock, date: `${g('weekday')}، ${g('day')} ${g('month')}` }
}

/**
 * The visit's agent colour floods the first screen; its character holds a phone
 * and Kuru's notifications land on the lock screen once, on load.
 */
export default function PersonalHero({ block }: SectionProps) {
  const lb = useT()
  const notes: Note[] = block.notes || []
  const floats: Float[] = block.floats || []
  const [ok, setOk] = useState<Record<number, boolean>>({})
  const root = useRef<HTMLElement>(null)
  const lines = String(block.heading || '').split('\n').filter(Boolean)
  const now = useNow()

  // iOS notification stack: open on arrival, collapse after a few seconds, open while the visitor is on the phone
  const [stacked, setStacked] = useState(false)
  const [hold, setHold] = useState(false) // pointer over the phone, keyboard focus inside, or a tap
  const [hs, setHs] = useState<number[]>([])
  const listRef = useRef<HTMLUListElement>(null)
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined)
  const arm = (ms = STACK_AFTER) => { clearTimeout(idle.current); idle.current = setTimeout(() => setStacked(true), ms) }
  useEffect(() => () => clearTimeout(idle.current), [])

  useIso(() => {
    const ul = listRef.current
    if (!ul) return
    const measure = () => setHs([...ul.querySelectorAll<HTMLElement>('.ph2-n-card')].map((c) => {
      const s = getComputedStyle(c)
      return (c.firstElementChild as HTMLElement).offsetHeight + parseFloat(s.paddingTop) + parseFloat(s.paddingBottom)
    }))
    measure()
    const ro = new ResizeObserver(measure)
    ul.querySelectorAll('.ph2-n-c').forEach((el) => ro.observe(el))
    ro.observe(ul)
    return () => ro.disconnect()
  }, [notes.length])

  const open = !stacked || hold
  const enter = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') { setHold(true); clearTimeout(idle.current) } }
  const leave = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') { setHold(false); setStacked(true) } }
  const tap = () => { if (!open) { setStacked(false); arm() } }

  useGSAP(() => {
    if (reduced()) { arm(); return }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 }, onComplete: () => arm() })
    tl.from('.ph2-eyebrow, .ph2-h1 > span', { yPercent: 60, opacity: 0, stagger: 0.09 })
      .from('.ph2-lead, .ph2-ctas, .ph2-note', { y: 16, opacity: 0, stagger: 0.07 }, '<0.3')
      .from('.ph2-aura', { scale: 0.6, opacity: 0, duration: 1.6 }, '<-0.2')
      .from('.ph2-phone', { y: 120, opacity: 0, duration: 1.2 }, '<0.15')
      .from('.ph2-fig', { x: 40, opacity: 0, duration: 1.1 }, '<0.35')
      .from('.ph2-float', { y: 24, scale: 0.92, opacity: 0, stagger: 0.18, duration: 0.8, ease: 'back.out(1.5)' }, '<0.2')
      // notifications land oldest first (they are listed newest first)
      .from([...root.current!.querySelectorAll('.ph2-n-card')].reverse(), { y: -24, scale: 0.94, opacity: 0, stagger: 0.45, duration: 0.7, ease: 'back.out(1.6)' }, '>-0.2')
  }, { scope: root })

  return (
    <section className="ph2" ref={root} data-enter>
      <div className="wrap ph2-in">
        <div className="ph2-copy">
          {block.eyebrow && <span className="ph2-eyebrow">{block.eyebrow}</span>}
          <h1 className="ph2-h1">{lines.map((l, i) => <span key={i}>{l}</span>)}</h1>
          {block.text && <p className="ph2-lead">{block.text}</p>}
          <div className="ph2-ctas">
            {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
            {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
          </div>
          {block.note && <p className="ph2-note">{block.note}</p>}
        </div>

        <div className="ph2-vis">
          <span className="ph2-aura" aria-hidden="true"><i /><i /><i /></span>
          {/* marketing composition around the phone: the agent in full, and what it already did (rule 4: figures outside the UI) */}
          <span className="ph2-fig" aria-hidden="true" />
          {floats.map((f, i) => (
            <div key={f.id || i} className={`ph2-float is-${i + 1}`}>
              {src(f.tool) && <img src={src(f.tool)} alt="" width={36} height={36} />}
              <span><small>{f.title}</small><b>{f.text}</b></span>
            </div>
          ))}
          <div className="ph2-phone" onPointerEnter={enter} onPointerLeave={leave}
            onFocus={() => { setHold(true); clearTimeout(idle.current) }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { setHold(false); arm(1500) } }}>
            <div className="ph2-screen">
              {/* live wallpaper in the visit's agent colour */}
              <span className="ph2-wall" aria-hidden="true"><i /><i /><i /><i /></span>
              <div className="ph2-clock">
                <small suppressHydrationWarning>{now?.date || block.date}</small>
                <b className="latin-num" suppressHydrationWarning>{now?.clock || block.clock}</b>
              </div>
              <ul ref={listRef} className={`ph2-notes${open ? '' : ' is-stack'}`} aria-label="اعلان‌های کورو" onClick={tap}
                style={{ height: hs.length ? (open
                  ? `calc(${hs.reduce((a, b) => a + b, 0)}px + ${hs.length - 1} * var(--n-gap))`
                  : `calc(${hs[0]}px + ${Math.min(hs.length - 1, 2)} * var(--n-peek))`) : undefined }}>
                {notes.map((n, i) => {
                  const d = Math.min(i, 2) // depth in the stack
                  const y = hs.slice(0, i).reduce((a, b) => a + b, 0)
                  const st: React.CSSProperties = !hs.length ? {} : open
                    ? { transform: `translateY(calc(${y}px + ${i} * var(--n-gap)))`, height: hs[i], zIndex: notes.length - i }
                    : { transform: `translateY(calc(${d} * var(--n-peek))) scale(${1 - d * 0.055})`, height: hs[0], zIndex: notes.length - i, opacity: i > 2 ? 0 : 1 }
                  return (
                    <li key={n.id || i} className={`ph2-n${!open && i > 0 ? ' is-behind' : ''}`} style={st} aria-hidden={!open && i > 0 ? true : undefined}>
                      <div className="ph2-n-card">
                        <div className="ph2-n-c">
                          <div className="ph2-n-top"><span className="ph2-app" aria-hidden="true" /><b>{lb('common.kuru')}</b><small>{n.time}</small></div>
                          <p>{ok[i] && n.done ? n.done : n.text}</p>
                          {n.ask && !ok[i] && (
                            <div className="ph2-n-act">
                              <button type="button" tabIndex={open ? 0 : -1} onClick={(e) => { e.stopPropagation(); setOk({ ...ok, [i]: true }) }}>{n.ask}</button>
                              <button type="button" tabIndex={open ? 0 : -1} onClick={(e) => e.stopPropagation()}>{lb('common.later')}</button>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
              {/* iOS lock-screen quick actions. Icons: replace with the Figma iOS kit exports (flashlight.svg / camera.svg) */}
              <div className="ph2-quick" dir="ltr" aria-hidden="true">
                <span><svg viewBox="0 0 24 24"><path d="M8 2.75h8a.75.75 0 0 1 .75.75v2.1c0 .5-.15.98-.43 1.39L15 8.9V20a2.25 2.25 0 0 1-2.25 2.25h-1.5A2.25 2.25 0 0 1 9 20V8.9L7.68 6.99a2.4 2.4 0 0 1-.43-1.39V3.5A.75.75 0 0 1 8 2.75Zm.75 1.5V5.5h6.5V4.25h-6.5ZM12 12.25a1 1 0 0 0-1 1v1.5a1 1 0 1 0 2 0v-1.5a1 1 0 0 0-1-1Z" /></svg></span>
                <span><svg viewBox="0 0 24 24"><path d="M9.2 4.5h5.6c.55 0 1.05.3 1.3.78l.72 1.37h1.93A2.75 2.75 0 0 1 21.5 9.4v8.35a2.75 2.75 0 0 1-2.75 2.75H5.25a2.75 2.75 0 0 1-2.75-2.75V9.4a2.75 2.75 0 0 1 2.75-2.75h1.93l.72-1.37c.25-.48.75-.78 1.3-.78ZM12 9.25a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0-8.5Zm0 1.75a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" /></svg></span>
              </div>
              <span className="ph2-homebar" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
