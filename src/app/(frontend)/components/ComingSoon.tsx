import '../styles/sections/hero.css'
import '../styles/sections/pages.css'
import '../styles/sections/soon.css'
import type { Home } from '../lib/data'

type Page = NonNullable<Home['page']>

/** Shown instead of a page's sections while its "به‌زودی" switch is on in the admin. */
export default function ComingSoon({ page }: { page: Page }) {
  const cs = page.comingSoon || {}
  return (
    <section className="hero ph soon" data-enter>
      <div className="soon-card">
        <div className="soon-copy">
          <span className="ph-eyebrow soon-eyebrow">{cs.eyebrow || 'به‌زودی'}</span>
          <h1 className="hero-h1"><span>{cs.title || page.title}</span></h1>
          {cs.text && <p className="hero-lead">{cs.text}</p>}
          {(cs.primary?.label || cs.secondary?.label) && (
            <div className="hero-ctas">
              {cs.primary?.label && <a className="btn btn-white btn-lg" href={cs.primary.href || '#'}>{cs.primary.label}</a>}
              {cs.secondary?.label && <a className="btn btn-dark btn-lg" href={cs.secondary.href || '#'}>{cs.secondary.label}</a>}
            </div>
          )}
          {cs.note && <p className="hero-note">{cs.note}</p>}
        </div>
        <span className="soon-fig" aria-hidden="true" />
      </div>
    </section>
  )
}
