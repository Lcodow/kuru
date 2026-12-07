export type Os = 'mac' | 'windows' | 'linux' | 'ios' | 'android'
export type Arch = 'arm' | 'x64' | null

type UAData = { platform?: string; getHighEntropyValues?: (h: string[]) => Promise<{ architecture?: string; bitness?: string }> }

/** Best-effort device detection (client only). */
export async function detect(): Promise<{ os: Os; arch: Arch }> {
  const nav = navigator as Navigator & { userAgentData?: UAData }
  const ua = nav.userAgent || ''
  const uad = nav.userAgentData
  const plat = (uad?.platform || nav.platform || '').toLowerCase()
  let os: Os = 'mac'
  if (/android/i.test(ua)) os = 'android'
  else if (/iphone|ipad|ipod/i.test(ua) || (plat === 'macintel' && navigator.maxTouchPoints > 1)) os = 'ios'
  else if (/win/i.test(plat) || /windows/i.test(ua)) os = 'windows'
  else if (/linux|x11|cros/i.test(plat + ua)) os = 'linux'

  let arch: Arch = null
  try {
    const h = await uad?.getHighEntropyValues?.(['architecture', 'bitness'])
    if (h?.architecture) arch = h.architecture.toLowerCase().startsWith('arm') ? 'arm' : 'x64'
  } catch { /* ignore */ }
  if (!arch && /arm64|aarch64/i.test(ua)) arch = 'arm'
  if (!arch && os === 'mac') {
    // Safari/Firefox hide the arch; Apple-GPU WebGL renderer hints at Apple silicon.
    try {
      const gl = document.createElement('canvas').getContext('webgl')
      const ext = gl?.getExtension('WEBGL_debug_renderer_info')
      const r = ext && gl ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
      if (/apple m\d|apple gpu/i.test(r)) arch = 'arm'
      else if (/intel|amd|radeon/i.test(r)) arch = 'x64'
    } catch { /* ignore */ }
  }
  return { os, arch }
}
