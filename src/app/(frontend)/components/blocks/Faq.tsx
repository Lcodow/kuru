'use client'
import '../../styles/sections/faq.css'
import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, reduced } from '../../lib/gsap'
import type { SectionProps } from '../../lib/data'
import { src } from '../../lib/media'

type Item = { n: number; q: string; a: string }

export default function Faq({ block, ctx }: SectionProps) {
  const items: Item[] = useMemo(
    () =>
      (ctx.faqs || []).map((f, i) => ({
        n: i + 1,
        q: String(f.question || ''),
        a: String(f.answer || ''),
      })),
    [ctx.faqs],
  )
  const [open, setOpen] = useState<number | null>(items.length ? 1 : null)
  const root = useRef<HTMLElement>(null)
  const first = useRef(true)

  const shown = items

  // Deep link: #faq-<n> opens that item.
  useEffect(() => {
    const go = () => {
      const m = /^#faq-(\d+)$/.exec(window.location.hash)
      if (!m) return
      const n = Number(m[1])
      if (!items.some((i) => i.n === n)) return
      setOpen(n)
      requestAnimationFrame(() =>
        document.getElementById(`faq-${n}`)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }),
      )
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [items])

  // Height animation whenever the open item changes.
  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const panels = el.querySelectorAll<HTMLElement>('.faq-panel')
      const instant = first.current || reduced()
      first.current = false
      panels.forEach((p) => {
        const isOpen = p.dataset.n === String(open)
        gsap.killTweensOf(p)
        if (instant) {
          gsap.set(p, { height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 })
        } else if (isOpen) {
          gsap.fromTo(p, { height: p.offsetHeight, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' })
        } else if (p.offsetHeight > 0) {
          gsap.to(p, { height: 0, opacity: 0, duration: 0.35, ease: 'power3.inOut' })
        }
      })
    },
    { scope: root, dependencies: [open, shown.length] },
  )

  const heading = String(block.heading || '')
  const intro = String(block.intro || '')
  const contactHref = String(block.contactHref || '')
  const contactLabel = String(block.contactLabel || '')

  return (
    <section ref={root} id="faq" className="sec s-faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <h2 id="faq-title">{heading}</h2>
          {intro && (
            <p className="faq-intro">
              {intro}{' '}
              {contactHref && contactLabel && (
                <a className="ulink" href={contactHref}>
                  {contactLabel}
                </a>
              )}
            </p>
          )}
          {src(block.figure) && <img className="faq-fig" src={src(block.figure)} alt="" width={260} height={260} loading="lazy" decoding="async" />}
        </div>

        <div className="faq-body">
          <ul className="faq-list">
            {shown.map((it) => {
              const isOpen = open === it.n
              return (
                <li key={it.n} id={`faq-${it.n}`} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${it.n}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${it.n}`}
                      onClick={() => setOpen(isOpen ? null : it.n)}
                    >
                      <span className="faq-q">{it.q}</span>
                      <span className="faq-ic" aria-hidden="true">
                        <i />
                        <i />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-panel"
                    id={`faq-a-${it.n}`}
                    data-n={it.n}
                    role="region"
                    aria-labelledby={`faq-q-${it.n}`}
                  >
                    <div className="faq-ans"><span className="faq-av" aria-hidden="true" /><p>{it.a}</p></div>
                  </div>
                </li>
              )
            })}
          </ul>

        </div>
      </div>
    </section>
  )
}
