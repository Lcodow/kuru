import '../../styles/sections/pages.css'
import '../../styles/sections/legal.css'
import { richText } from '../../lib/richtext'
import type { SectionProps } from '../../lib/data'
import ProseToc from './ProseToc'

type Item = { title: string; text?: string }
type Link = { label: string; href: string }

export default function Prose({ block }: SectionProps) {
  const { nodes, headings } = richText(block.body)
  const toc = block.toc && headings.length > 1
  const summary: Item[] = block.summary || []
  const docs: Link[] = block.docs || []
  const help = block.help?.title ? block.help : null
  const legal = summary.length > 0 || docs.length > 0
  return (
    <section className={`sec s-prose${toc ? ' has-toc' : ''}${legal ? ' is-legal' : ''}`} id={block.anchor || undefined}>
      {summary.length > 0 && (
        <div className="wrap lg-sum">
          {block.summaryTitle && <h2 className="lg-sum-h">{block.summaryTitle}</h2>}
          <ul className="lg-sum-list">
            {summary.map((s, i) => (
              <li key={i}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <b>{s.title}</b>
                {s.text && <p>{s.text}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="wrap pr-grid">
        {toc && <ProseToc headings={headings} docs={docs} help={help} />}
        <div className="pr-body prose">
          {block.heading && <h2 className="pr-title">{block.heading}</h2>}
          {nodes}
        </div>
      </div>
    </section>
  )
}
