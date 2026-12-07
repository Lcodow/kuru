import '../../styles/sections/org.css'
import type { SectionProps } from '../../lib/data'

/** A security report card: one card per question, its tag set large, the verified answer under a seal. */
export default function SecurityQa({ block }: SectionProps) {
  const items: { id?: string; q: string; a: string; tag?: string }[] = block.items || []
  return (
    <section className="sec s-sqa is-cards" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="sqa-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <ol className="sq-grid">
          {items.map((it, i) => (
            <li key={it.id || i} className="sq-card">
              <div className="sq-top">
                {it.tag && <span className="sq-tag" dir="auto">{it.tag}</span>}
                <span className="sq-seal" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </div>
              <p className="sq-q">{it.q}</p>
              <p className="sq-a">{it.a}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
