/** Readable text colour for a fill: near-black on light colours, white on dark ones (WCAG relative luminance). */
export function onColor(hex?: string | null): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '')
  if (!m) return '#fff'
  const n = parseInt(m[1], 16)
  const lin = (c: number) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255)
  return L > 0.36 ? '#0b0b0c' : '#fff'
}

/** Inline style that makes an element an agent's zone (rule 1 in CLAUDE.md). */
export const botStyle = (hex?: string | null) => (hex ? { ['--bot' as string]: hex, ['--bot-on' as string]: onColor(hex) } : undefined)
