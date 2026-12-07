import '../../styles/sections/pages.css'
import type { SectionProps } from '../../lib/data'

export default function Steps({ block }: SectionProps) {
  const items: { id?: string; title: string; text?: string }[] = block.items || []
  return (
    <section className="sec s-steps" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="st-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <ol className="st-list" style={{ ['--n' as string]: items.length }}>
          {items.map((it, i) => (
            <li key={it.id || i}>
              <span className="st-dot" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>
              <h3>{it.title}</h3>
              {it.text && <p>{it.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
