import '../../styles/sections/pages.css'
import type { SectionProps } from '../../lib/data'

/** Closing band: the visit's agent figure beside one heading and two buttons. */
export default function CtaBand({ block }: SectionProps) {
  return (
    <section className="sec s-cta">
      <div className="wrap">
        <div className="cta-card">
          <div className="cta-copy">
            {block.heading && <h2>{block.heading}</h2>}
            {block.text && <p>{block.text}</p>}
            <div className="cta-btns">
              {block.primary?.label && <a className="btn btn-white btn-lg" href={block.primary.href || '#'}>{block.primary.label}</a>}
              {block.secondary?.label && <a className="btn btn-dark btn-lg" href={block.secondary.href || '#'}>{block.secondary.label}</a>}
            </div>
          </div>
          <span className="cta-fig" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
