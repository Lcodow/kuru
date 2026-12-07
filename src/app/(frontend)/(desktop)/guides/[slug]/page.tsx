import Link from 'next/link'
import '../../../styles/sections/pages.css'
import '../../../styles/sections/legal.css'
import '../../../styles/sections/guide-index.css'
import '../../../styles/sections/guide.css'
import { notFound } from 'next/navigation'
import { getCms, getSite, src } from '../../../lib/data'
import { richText } from '../../../lib/richtext'
import { botStyle } from '../../../lib/onColor'
import ProseToc from '../../../components/blocks/ProseToc'
import { Card } from '../../../components/blocks/GuideIndex'

type P = { params: Promise<{ slug: string }> }

const find = async (slug: string) => {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'guides', sort: 'order', depth: 1, limit: 100 })
  return { g: docs.find((d) => d.slug === decodeURIComponent(slug)), all: docs }
}

export async function generateMetadata({ params }: P) {
  const { g } = await find((await params).slug)
  return g ? { title: `${g.title} — راهنماهای کورو`, description: g.summary || undefined, alternates: { canonical: `/guides/${g.slug}` } } : {}
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const card = (d: any) => ({
  slug: String(d.slug), title: d.title, audience: d.audience || '', color: d.color || '#2f5bd3',
  image: src(d.figure) || src(d.closeup), summary: d.summary || '',
})

/** One team guide: a split hero in the guide's colour, numbered chapters with a live table of contents, then the other guides. */
export default async function GuidePage({ params }: P) {
  const { g, all } = await find((await params).slug)
  if (!g) notFound()
  const t = ((await getSite()).settings as { guide?: Record<string, string> & { helpLink?: { label?: string; href?: string } } }).guide || {}
  const fill = (tpl: string | undefined, fb: string, v: Record<string, string> = {}) =>
    (tpl || fb).replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '').replace(/\s+/g, ' ').trim()
  const team = g.audience || ''
  const { nodes, headings } = richText(g.body)
  const img = src(g.figure) || src((g as { closeup?: unknown }).closeup)
  const others = all.filter((d) => d.id !== g.id).slice(0, 3).map(card)
  const words = JSON.stringify(g.body || '').split(/\s+/).length
  const minutes = Math.max(2, Math.round(words / 180)).toLocaleString('fa-IR')

  return (
    <article className="s-guide" style={botStyle(g.color || '#2f5bd3')}>
      <header className="wrap gd-hero" data-enter>
        <div className="gd-txt">
          <Link className="gd-back" href="/guides">{fill(t.back, 'همه‌ی راهنماها')}</Link>
          <div className="gd-meta">
            {team && <span className="gi-chip">{fill(t.team, 'تیم {team}', { team })}</span>}
            <span>{fill(t.minutes, '{n} دقیقه مطالعه', { n: minutes })}</span>
          </div>
          <h1>{g.title}</h1>
          {g.summary && <p>{g.summary}</p>}
        </div>
        <div className="gd-art">{img && <img src={img} alt="" fetchPriority="high" />}</div>
      </header>

      <section className={`sec s-prose is-legal${headings.length > 1 ? ' has-toc' : ''}`}>
        <div className="wrap pr-grid">
          {headings.length > 1 && (
            <ProseToc headings={headings} docs={[]} label={fill(t.toc, 'در این صفحه')} help={{
              title: fill(t.helpTitle, 'کورو برای تیم {team}', { team }),
              text: t.helpText || undefined,
              link: t.helpLink?.label ? { label: t.helpLink.label, href: t.helpLink.href || '/teams' } : undefined,
            }} />
          )}
          <div className="pr-body prose">{nodes}</div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="sec gd-more">
          <div className="wrap">
            <div className="gd-more-h"><h2>{fill(t.moreHeading, 'راهنماهای تیم‌های دیگر')}</h2><Link href="/guides">{fill(t.back, 'همه‌ی راهنماها')}</Link></div>
            <div className="gi-grid">{others.map((o) => <Card key={o.slug} g={o} read={fill(t.read, 'خواندن راهنما')} team={fill(t.team, 'تیم {team}', { team: o.audience })} />)}</div>
          </div>
        </section>
      )}
    </article>
  )
}
