import '../../styles/sections/about.css'
import type { SectionProps } from '../../lib/data'

type Fact = { id?: string; label: string; value: string }
type Point = { id?: string; title: string; text?: string }

export default function CompanyFacts({ block }: SectionProps) {
  const facts: Fact[] = block.facts || []
  const points: Point[] = block.points || []
  return (
    <section className="sec s-company" id={block.anchor || undefined}>
      <div className="wrap cf-grid">
        <div className="cf-side">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
          {points.length > 0 && (
            <ul className="cf-points">
              {points.map((p, i) => (
                <li key={p.id || i}><b>{p.title}</b>{p.text && <span>{p.text}</span>}</li>
              ))}
            </ul>
          )}
        </div>
        <figure className="cf-card">
          {block.cardTitle && <figcaption>{block.cardTitle}</figcaption>}
          <dl>
            {facts.map((f, i) => (
              <div key={f.id || i}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
          {block.source && (block.sourceLink
            ? <a className="cf-src" href={block.sourceLink} target="_blank" rel="noopener noreferrer">{block.source}</a>
            : <small className="cf-src">{block.source}</small>)}
        </figure>
      </div>
    </section>
  )
}
