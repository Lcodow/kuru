import '../../styles/sections/about.css'
import { richText } from '../../lib/richtext'
import type { SectionProps } from '../../lib/data'

/** About: a large statement on one side, the story in two columns on the other. */
export default function AboutStory({ block }: SectionProps) {
  const { nodes } = richText(block.body)
  return (
    <section className="sec s-story" id={block.anchor || undefined}>
      <div className="wrap st2-grid">
        <div className="st2-side">
          {block.heading && <h2>{block.heading}</h2>}
          <p className="st2-statement">{block.statement}</p>
        </div>
        <div className="st2-body prose">{nodes}</div>
      </div>
    </section>
  )
}
