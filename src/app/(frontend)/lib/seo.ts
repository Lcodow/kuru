import { getHome, getCms } from './data'

export const SITE = 'https://kuru-bot.ir'

/** Absolute URL of a site path. */
export const url = (path = '/') => new URL(path, SITE).toString()

/** Guides that have their own page, for the sitemap and llms.txt. */
export async function getGuideDocs() {
  const payload = await getCms()
  const { docs } = await payload.find({ collection: 'guides', limit: 200, depth: 0 })
  return docs as { slug?: string | null; title?: string | null; summary?: string | null; updatedAt?: string }[]
}

/** schema.org graph for the home page: the company, the site, the app with its prices, and the FAQ. */
export async function homeJsonLd() {
  const { page, plans, faqs } = await getHome()
  const offers = plans
    .filter((p) => p.audience === 'personal' && typeof p.price === 'number')
    .map((p) => ({ '@type': 'Offer', name: p.name, price: Math.round((p.price as number) * 10_000_000), priceCurrency: 'IRR' /* prices are stored in million toman */, description: p.billing || undefined }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': url('/#org'), name: 'کورو', alternateName: 'KURU', url: SITE, logo: url('/brand/icon.png'),
        legalName: 'شرکت راهکاران هوشمند توسعه زندگی', email: 'support@kuru-bot.ir',
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'customer support', email: 'support@kuru-bot.ir', availableLanguage: 'fa' },
          { '@type': 'ContactPoint', contactType: 'sales', email: 'sales@kuru-bot.ir', availableLanguage: 'fa' },
        ] },
      { '@type': 'WebSite', '@id': url('/#site'), url: SITE, name: 'کورو', inLanguage: 'fa-IR', publisher: { '@id': url('/#org') } },
      { '@type': 'SoftwareApplication', name: 'کورو', applicationCategory: 'BusinessApplication',
        operatingSystem: 'macOS, Windows, Linux, iOS, Android, Web', description: page?.description || undefined,
        publisher: { '@id': url('/#org') }, offers },
      faqs.length > 0 && { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    ].filter(Boolean),
  }
}

/** Escaped for a <script> tag. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
