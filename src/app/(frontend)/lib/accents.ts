import { POSES, characterOf, poseUrl } from './poses'
/**
 * Per-visit accent theme.
 * Each visit picks one KURU agent at random; its colour becomes the primary colour, its avatar
 * and figure appear in the hero and section 2. Text colours are derived so they meet WCAG AA
 * (4.5:1) on the dark and the light surfaces.
 */

type RGB = [number, number, number]

const hex = (h: string): RGB => {
  const s = h.replace('#', '')
  const f = s.length === 3 ? s.split('').map((c) => c + c).join('') : s
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)) as RGB
}
const toHex = (c: RGB) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')
const lum = ([r, g, b]: RGB) => {
  const ch = (v: number) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)
}
export const contrast = (a: string, b: string) => {
  const [l1, l2] = [lum(hex(a)), lum(hex(b))].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB

/** Move the colour toward `to` until it reaches `ratio` against `bg`. */
function reach(color: string, bg: string, to: string, ratio = 4.5) {
  const c = hex(color), t = hex(to)
  for (let k = 0; k <= 1.0001; k += 0.02) {
    const out = toHex(mix(c, t, k))
    if (contrast(out, bg) >= ratio) return out
  }
  return to
}

const DARK_SURFACE = '#141416'
const LIGHT_SURFACE = '#ffffff'

export type Accent = { name: string; color: string; avatar: string; figure: string }

/** CSS custom properties for one accent in both themes. */
export function accentVars(a: Accent) {
  // the button colour is deep enough for white text in both themes (>= 4.5:1)
  const btn = reach(a.color, '#ffffff', '#000000', 4.5)
  return {
    dark: {
      '--accent': reach(btn, DARK_SURFACE, '#ffffff'),
      '--accent-strong': btn,
      '--accent-on': '#ffffff',
      '--accent-soft': btn + '33',
      '--glow': btn + '55',
    },
    light: {
      '--accent': reach(btn, LIGHT_SURFACE, '#000000'),
      '--accent-strong': btn,
      '--accent-on': '#ffffff',
      '--accent-soft': btn + '1f',
      '--glow': btn + '33',
    },
  }
}

const decl = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(';')

/** The <style> body: one rule per accent and theme, keyed by html[data-agent]. */
export function accentCss(list: Accent[]) {
  return list.map((a, i) => {
    const v = accentVars(a)
    const key = characterOf(a.avatar) || characterOf(a.figure)
    const poses = key ? POSES.map((p) => `;--agent-pose-${p}:url("${poseUrl(key, p)}")`).join('') : ''
    const imgs = `--agent-avatar:url("${a.avatar}");--agent-figure:url("${a.figure}")${poses}`
    return `html[data-agent="${i}"]{${imgs}}` +
      `html[data-agent="${i}"][data-theme="dark"]{${decl(v.dark)}}` +
      `html[data-agent="${i}"][data-theme="light"]{${decl(v.light)}}`
  }).join('\n')
}
