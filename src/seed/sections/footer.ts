import type { SectionSeed } from '../types'
import { APP_URL } from '../palette'

const L = (label: string, href: string) => ({ label, href })

/** Footer is a global (src/globals/Footer.ts), not a page block: update it and return null. */
const seed: SectionSeed = async ({ payload, media }) => {
  const crew: [string, string][] = [['01-artist', 'شبکه‌های اجتماعی'], ['10-astronomer', 'پژوهشگر'], ['07-programmer', 'تست‌کننده'], ['05-chef', 'مدیر هزینه‌ها'], ['11-teacher', 'مدیر دفتر']]
  const avatars = []
  for (const [f, role] of crew) avatars.push({ image: await media(`roles/${f}.webp`, ''), role })
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      cta: {
        show: false,
        avatars,
        heading: 'اولین هم‌تیمی‌ات را انتخاب کن',
        text: 'یکی را انتخاب کن؛ چند دقیقه بعد اولین کارش را تحویل گرفته‌ای.',
        primary: L('شروع کن', '#pricing'),
        secondary: L('تماس با فروش', '/contact'),
      },
      logoAlt: 'کورو',
      columns: [
        { title: 'محصول', links: [L('امکانات', '/#features'), L('هم‌تیمی‌ها', '/#jobs'), L('قیمت‌ها', '/#pricing'), L('دانلود', APP_URL)] },
        { title: 'برای چه کسی', links: [L('شخصی', '/personal'), L('تیم‌ها', '/teams'), L('سازمانی', '/enterprise'), L('راهنماها', '/guides')] },
        { title: 'کورو', links: [L('درباره‌ی ما', '/about'), L('تماس با ما', '/contact'), L('سؤالات پرتکرار', '/#faq'), L('حریم خصوصی', '/privacy'), L('شرایط استفاده', '/terms')] },
      ],
      copyright: '© ۲۰۲۶ کورو',
      language: '', // one language only: no switcher
      // add the real profile addresses here (or in the admin); placeholders are not shown
      socials: [],
    } as never,
  })
  return null
}
export default seed
