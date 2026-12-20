import { getCms, getHome } from '../lib/data'
import { url, getGuideDocs } from '../lib/seo'

export const dynamic = 'force-dynamic'

/** llms.txt (llmstxt.org): a plain summary AI assistants read to describe KURU correctly. Built from Payload. */
export async function GET() {
  const payload = await getCms()
  const [{ page, faqs, plans }, pages, guides] = await Promise.all([
    getHome(),
    payload.find({ collection: 'pages', limit: 200, depth: 0 }),
    getGuideDocs(),
  ])
  const live = pages.docs.filter((d) => d.slug !== 'home' && !(d as { comingSoon?: { enabled?: boolean } }).comingSoon?.enabled)
  const soon = pages.docs.filter((d) => (d as { comingSoon?: { enabled?: boolean } }).comingSoon?.enabled)
  const personal = plans.filter((p) => p.audience === 'personal')
  const lines = [
    '# کورو (KURU)',
    '',
    `> ${page?.description || 'تیم هوش مصنوعی‌ای که کار را تا آخر می‌برد.'}`,
    '',
    'کورو محصول شرکت راهکاران هوشمند توسعه زندگی است و برای فارسی‌زبان‌ها ساخته شده. هر هم‌تیمی هوش مصنوعی کامپیوتر و حافظه‌ی خودش را دارد، با ابزارهای کاربر کار می‌کند و پیش از پرداخت، ارسال پیام یا حذف چیزی تأیید می‌گیرد.',
    soon.length ? `به‌زودی: ${soon.map((d) => d.title).join('، ')}.` : '',
    '',
    '## صفحه‌ها',
    ...live.map((d) => `- [${d.title}](${url('/' + d.slug)})${d.description ? `: ${d.description}` : ''}`),
    '',
    '## راهنماها',
    ...guides.filter((g) => g.slug).map((g) => `- [${g.title}](${url('/guides/' + g.slug)})${g.summary ? `: ${g.summary}` : ''}`),
    '',
    '## قیمت‌ها (پلن شخصی، ماهانه)',
    ...personal.map((p) => `- ${p.name}: ${typeof p.price === 'number' ? `${p.price} میلیون تومان در ماه` : p.priceNote || ''}`),
    '',
    '## سؤالات پرتکرار',
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
    '## تماس',
    '- پشتیبانی: support@kuru-bot.ir',
    '- فروش: sales@kuru-bot.ir',
    '- حقوقی و حریم خصوصی: legal@kuru-bot.ir',
  ]
  return new Response(lines.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
