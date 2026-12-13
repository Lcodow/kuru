import type { SectionSeed } from '../types'
import { APP_URL } from '../palette'

const seed: SectionSeed = async () => ({
  blockType: 'jobs',
  heading: 'کارهای زندگی هم با کورو',
  text: 'بلیت، قبض، نوبت دکتر و خرید هفته؛ از همان گوشی که همیشه دستت است. یکی را انتخاب کن و ببین چطور انجامش می‌دهد.',
  ctaPrefix: 'ساختن هم‌تیمی',
  ctaHref: APP_URL,
  listTitle: 'هم‌تیمی‌ها',
  placeholder: 'پیام به {name}',
  computerLabel: 'در حال کار روی کامپیوتر…',
  approveLabel: 'تأیید',
  editLabel: 'تغییر',
  editMessage: 'یک چیز را عوض کن، بعد دوباره نشانم بده.',
  editReply: 'باشه، اصلاحش کردم. نسخه‌ی تازه همین بالاست؛ هر وقت خواستی تأیید کن.',
  reply: 'گرفتم. همین الان شروع می‌کنم و وقتی تمام شد خبرت می‌کنم.',
})
export default seed
