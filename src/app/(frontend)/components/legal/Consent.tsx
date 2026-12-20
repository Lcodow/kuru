'use client'
import { useEffect, useState } from 'react'
import { useT } from '../../lib/labels'

const KEY = 'kuru-consent'
const SITE = 'f92f7d23-04be-4387-9879-e20eae54e032'
const SCRIPTS = ['https://analytics.kuru-bot.ir/script.js', 'https://analytics.kuru-bot.ir/recorder.js']

/** Analytics (Umami + recorder) load only after the visitor says yes; the choice is kept in localStorage. */
function loadAnalytics() {
  for (const src of SCRIPTS) {
    if (document.querySelector(`script[src="${src}"]`)) continue
    const s = document.createElement('script')
    s.defer = true
    s.src = src
    s.dataset.websiteId = SITE
    document.head.appendChild(s)
  }
}

export default function Consent() {
  const lb = useT()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let v: string | null = null
    try { v = localStorage.getItem(KEY) } catch {}
    if (v === 'yes') loadAnalytics()
    else if (v !== 'no') setOpen(true)
  }, [])
  const choose = (yes: boolean) => {
    try { localStorage.setItem(KEY, yes ? 'yes' : 'no') } catch {}
    if (yes) loadAnalytics()
    setOpen(false)
  }
  if (!open) return null
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label={lb('common.consentLabel')}>
      <p>{lb('common.consentText')}</p>
      <div className="consent-act">
        <button type="button" className="btn btn-white btn-sm" onClick={() => choose(true)}>{lb('common.consentAccept')}</button>
        <button type="button" className="btn btn-dark btn-sm" onClick={() => choose(false)}>{lb('common.consentDecline')}</button>
      </div>
    </div>
  )
}
