'use client'
import { useT } from '../../lib/labels'
import '../../styles/sections/pages.css'
import { useEffect, useState, type FormEvent } from 'react'
import type { SectionProps } from '../../lib/data'

type Errs = Partial<Record<'name' | 'email' | 'message' | 'form', string>>
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Line icons for the channel cards (24px grid, stroke = currentColor). */
const ICON: Record<string, string> = {
  support: 'M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 13a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2zM17 17a5 5 0 0 1-5 4',
  sales: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  legal: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6zM9 12l2 2 4-4',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
}

/** Contact form → POST /api/messages (Payload collection «پیام‌های تماس»). */
export default function Contact({ block }: SectionProps) {
  const lb = useT()
  const topics = String(block.topics || '').split('\n').map((t) => t.trim()).filter(Boolean)
  const channels: { id?: string; icon?: string; label: string; value: string; href?: string; note?: string }[] = block.channels || []
  const [topic, setTopic] = useState(topics[0] || '')
  // /contact?topic=… (e.g. from the pricing page) opens the form on that topic
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('topic')
    if (q && topics.includes(q)) setTopic(q)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const [errs, setErrs] = useState<Errs>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const data = Object.fromEntries(['name', 'email', 'company', 'topic', 'message'].map((k) => [k, String(f.get(k) || '').trim()]))
    const next: Errs = {}
    if (!data.name) next.name = lb('contact.errName')
    if (!EMAIL.test(data.email)) next.email = lb('contact.errEmail')
    if (data.message.length < 10) next.message = lb('contact.errMessage')
    setErrs(next)
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, page: location.pathname }) })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent')
    } catch {
      setState('idle')
      setErrs({ form: lb('contact.errSend') })
    }
  }

  const field = (name: 'name' | 'email' | 'message') => ({
    id: `c-${name}`, name, 'aria-invalid': errs[name] ? true : undefined, 'aria-describedby': errs[name] ? `c-${name}-err` : undefined,
  })
  const err = (name: 'name' | 'email' | 'message') => errs[name] && <small className="ct-err" id={`c-${name}-err`}>{errs[name]}</small>

  return (
    <section className="sec s-contact" id={block.anchor || 'contact'}>
      <div className="wrap ct-grid">
        <div className="ct-side">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p className="ct-intro">{block.text}</p>}
          {block.hours && <span className="ct-hours"><i aria-hidden="true" />{block.hours}</span>}
          {channels.length > 0 && (
            <ul className="ct-ch">
              {channels.map((c, i) => {
                const body = (
                  <>
                    <span className="ct-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[c.icon || 'mail'] || ICON.mail} /></svg></span>
                    <small>{c.label}</small>
                    <b dir="auto">{c.value}</b>
                    {c.note && <span className="ct-note">{c.note}</span>}
                  </>
                )
                return <li key={c.id || i}>{c.href ? <a href={c.href}>{body}</a> : <div>{body}</div>}</li>
              })}
            </ul>
          )}
          <span className="ct-av" aria-hidden="true" />
        </div>

        <div className="ct-card">
          {state === 'sent' ? (
            <div className="ct-done" role="status">
              <span className="ct-tick" aria-hidden="true">✓</span>
              <h3>{block.success || 'پیامت رسید.'}</h3>
              <button type="button" className="btn btn-dark" onClick={() => setState('idle')}>{lb('contact.another')}</button>
            </div>
          ) : (
            <form noValidate onSubmit={submit}>
              <div className="ct-row">
                <label><span>{lb('contact.name')}</span><input {...field('name')} autoComplete="name" required />{err('name')}</label>
                <label><span>{lb('contact.email')}</span><input {...field('email')} type="email" dir="ltr" autoComplete="email" inputMode="email" required />{err('email')}</label>
              </div>
              <div className="ct-row">
                <label><span>{lb('contact.company')} <em>{lb('contact.optional')}</em></span><input id="c-company" name="company" autoComplete="organization" /></label>
                {topics.length > 0 && (
                  <label><span>{lb('contact.topic')}</span>
                    <select id="c-topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
                  </label>
                )}
              </div>
              <label><span>{lb('contact.message')}</span><textarea {...field('message')} rows={6} required />{err('message')}</label>
              {errs.form && <p className="ct-err" role="alert">{errs.form}</p>}
              <button className="btn btn-white btn-lg ct-send" disabled={state === 'sending'}>{state === 'sending' ? 'در حال فرستادن…' : block.submitLabel || 'فرستادن پیام'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
