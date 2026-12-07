import '../../styles/sections/about.css'
import { src } from '../../lib/media'
import type { SectionProps } from '../../lib/data'

export default function TeamGrid({ block }: SectionProps) {
  const members: { id?: string; name: string; role?: string; photo?: unknown }[] = block.members || []
  return (
    <section className="sec s-people" id={block.anchor || undefined}>
      <div className="wrap">
        <div className="ab-head">
          {block.heading && <h2>{block.heading}</h2>}
          {block.text && <p>{block.text}</p>}
        </div>
        <ul className="pp-grid">
          {members.map((m, i) => (
            <li key={m.id || i}>
              <div className="pp-photo">{src(m.photo) ? <img src={src(m.photo)} alt={m.name} width={400} height={480} loading="lazy" /> : <span aria-hidden="true">{m.name.slice(0, 1)}</span>}</div>
              <b>{m.name}</b>
              {m.role && <small>{m.role}</small>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
