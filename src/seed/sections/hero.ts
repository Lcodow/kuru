import type { SectionSeed } from '../types'
import { APP_URL } from '../palette'

const seed: SectionSeed = async () => ({
  blockType: 'hero',
  before: 'بسپارش به',
  brand: 'کورو',
  mobileText: '**تیم هوش مصنوعی تو.** کار را تا آخر می‌برد و فقط برای تأیید سراغت می‌آید.',
  text: 'کارهای تکراری‌ات را به یک تیم هوش مصنوعی بسپار. هم‌تیمی‌های کورو وارد ابزارهایت می‌شوند، کار را تا آخر انجام می‌دهند و فقط برای تأیید سراغت می‌آیند.',
  primary: { label: 'دانلود کورو | نسخه‌ی {device}', href: APP_URL },
  secondary: { label: 'اشتراک تیم و سازمان', href: '#pricing' },
})
export default seed
