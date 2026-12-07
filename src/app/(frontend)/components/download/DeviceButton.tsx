'use client'
import { useT } from '../../lib/labels'
import { useEffect, useState } from 'react'
import { detect, type Os } from './detect'
import { OsIcon } from './icons'

export const OS_NAME: Record<Os, string> = { mac: 'مک', windows: 'ویندوز', linux: 'لینوکس', ios: 'آیفون', android: 'اندروید' }

/** The visitor's device (client only; macOS until detected so SSR and first paint agree). */
export function useDevice() {
  const [os, setOs] = useState<Os>('mac')
  useEffect(() => { let live = true; detect().then((d) => { if (live) setOs(d.os) }); return () => { live = false } }, [])
  return os
}

/**
 * "Download for <device>" with the device's icon.
 * `label` may contain {device} and a `|` before a quieter second part, e.g. «دانلود کورو | نسخه‌ی {device}».
 */
export default function DeviceButton({ label = 'دانلود برای {device}', href, onClick, className = 'btn btn-white btn-lg', device }: {
  label?: string; href?: string; onClick?: () => void; className?: string; device?: Os
}) {
  const lb = useT()
  const detected = useDevice()
  const os = device || detected
  // "main|sub" → «دانلود کورو» + a quieter «نسخه‌ی مک»
  const [main, sub] = label.replace(/\{device\}/g, lb(`pricing.${os}`)).split('|').map((x) => x.trim())
  const inner = <><OsIcon os={os} size={18} /><span className="dev-main">{main}</span>{sub && <span className="dev-sub">{sub}</span>}</>
  return onClick
    ? <button type="button" className={className} onClick={onClick} aria-haspopup="dialog">{inner}</button>
    : <a className={className} href={href || '#download'}>{inner}</a>
}
