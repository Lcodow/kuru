import type { ReactNode } from 'react'

/** Minimal Lexical → JSX renderer (headings, paragraphs, lists, quotes, links, bold/italic). */
type Node = { type?: string; tag?: string; listType?: string; text?: string; format?: number | string; url?: string; fields?: { url?: string; newTab?: boolean }; children?: Node[] }

export type Heading = { id: string; text: string }

export const plain = (n: Node): string => n.text ?? (n.children || []).map(plain).join('')
const slugify = (t: string, i: number) => `s-${i + 1}-${t.trim().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}-]/gu, '').slice(0, 40)}`

function inline(n: Node, k: number): ReactNode {
  if (n.type === 'linebreak') return <br key={k} />
  if (n.type === 'link' || n.type === 'autolink') {
    const href = n.fields?.url || n.url || '#'
    return <a key={k} className="ulink" href={href} {...(n.fields?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{(n.children || []).map(inline)}</a>
  }
  if (n.text != null) {
    const f = typeof n.format === 'number' ? n.format : 0
    let el: ReactNode = n.text
    if (f & 16) el = <code>{el}</code>
    if (f & 2) el = <em>{el}</em>
    if (f & 1) el = <strong>{el}</strong>
    return <span key={k}>{el}</span>
  }
  return <span key={k}>{(n.children || []).map(inline)}</span>
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function richText(value: any): { nodes: ReactNode[]; headings: Heading[] } {
  const roots: Node[] = value?.root?.children || []
  const headings: Heading[] = []
  const nodes = roots.map((n, i) => {
    const kids = (n.children || []).map(inline)
    switch (n.type) {
      case 'heading': {
        const t = plain(n)
        if (n.tag === 'h3' || n.tag === 'h4') return <h3 key={i}>{kids}</h3>
        const id = slugify(t, headings.length)
        headings.push({ id, text: t })
        return <h2 key={i} id={id}>{kids}</h2>
      }
      case 'list': {
        const items = (n.children || []).map((c, j) => <li key={j}>{(c.children || []).map(inline)}</li>)
        return n.listType === 'number' ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>
      }
      case 'quote': return <blockquote key={i}>{kids}</blockquote>
      default: return plain(n) ? <p key={i}>{kids}</p> : null
    }
  })
  return { nodes, headings }
}
