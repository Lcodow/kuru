import '../../styles/sections/pages.css'
import { src } from '../../lib/media'
import { poseUrl } from '../../lib/poses'
import type { SectionProps } from '../../lib/data'

type Item = { id?: string; title: string; text?: string; tag?: string; icon?: unknown; character?: string }

export default function FeatureGrid({ block }: SectionProps) {
  const items: Item[] = block.items || []
  return (
    <section className="sec s-feat" id={block.anchor || undefined}>
      <div className="wrap">
        {(block.heading || block.text) && (
          <div className="center-head">
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p>{block.text}</p>}
          </div>
        )}
        <ul className="ft-grid" data-count={items.length}>
          {items.map((it, i) => {
            const icon = src(it.icon)
            const round = /\.(webp|png|jpe?g)/i.test(icon)
            return (
              <li key={it.id || i} className="ft-card">
                {it.character ? <img className="ft-pose" src={poseUrl(it.character, 'present')} alt="" width={160} height={160} loading="lazy" /> : icon ? <img className={round ? 'ft-av' : 'ft-ic'} src={icon} alt="" width={48} height={48} loading="lazy" /> : !it.tag && <span className="ft-num" aria-hidden="true">{(i + 1).toLocaleString('fa-IR')}</span>}
                {it.tag && <small className="ft-tag">{it.tag}</small>}
                <h3>{it.title}</h3>
                {it.text && <p>{it.text}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
