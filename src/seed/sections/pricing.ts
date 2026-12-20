import type { SectionSeed } from '../types'
import { APP_URL } from '../palette'

const apps: [string, string, string][] = [
  ['slack', 'Slack', 'پیام‌رسان'], ['gmail', 'Gmail', 'ایمیل'], ['google-calendar', 'Google Calendar', 'تقویم'],
  ['notion', 'Notion', 'اسناد'], ['google-drive', 'Google Drive', 'فایل'], ['github', 'GitHub', 'کد'],
  ['figma', 'Figma', 'طراحی'], ['linear', 'Linear', 'پروژه'], ['google-sheets', 'Google Sheets', 'جدول'],
  ['jira', 'Jira', 'پروژه'], ['hubspot', 'HubSpot', 'فروش'], ['trello', 'Trello', 'پروژه'],
  ['airtable', 'Airtable', 'داده'], ['asana', 'Asana', 'پروژه'], ['stripe', 'Stripe', 'پرداخت'],
  ['shopify', 'Shopify', 'فروشگاه'], ['dropbox', 'Dropbox', 'فایل'], ['discord', 'Discord', 'پیام‌رسان'],
]

const rows = (r: [string, string][]) => r.map(([label, value]) => ({ label, value }))

const seed: SectionSeed = async ({ payload, media }) => {
  for (const [i, [file, name, category]] of apps.entries()) {
    await payload.create({ collection: 'integrations', data: { name, category, order: i, inStrip: true, logo: await media(`apps/${file}.svg`, name) } as never })
  }

  // million toman / month, from the Figma deck at $1 = 300,000 toman
  const inc = (label: string, ...f: string[]) => ({ includesLabel: label, features: f })
  const team = (n: number) => 15 + n * 3.6
  const ent = (n: number) => 150 + n * 5.1
  const plans = [
    { name: 'استاندارد', audience: 'personal', price: 4.5, billing: 'پرداخت ماهانه', cta: 'شروع با استاندارد',
      ...inc('شامل:', 'کامپیوتر اختصاصی برای هر هم‌تیمی', 'ورود به ابزارهای خودت', 'روتین‌های زمان‌بندی‌شده', 'روی دسکتاپ، موبایل و تلگرام', 'مصرف هفتگی کورو') },
    { name: 'حرفه‌ای', audience: 'personal', price: 9, billing: 'پرداخت ماهانه', cta: 'شروع با حرفه‌ای',
      ...inc('همه‌چیز در استاندارد، به‌علاوه:', '۳٫۵ برابر مصرف استاندارد', 'دسترسی اولویت‌دار در ساعت‌های شلوغ') },
    { name: 'مکس', audience: 'personal', price: 30, billing: 'پرداخت ماهانه', cta: 'شروع با مکس',
      ...inc('همه‌چیز در حرفه‌ای، به‌علاوه:', '۱۲ برابر مصرف استاندارد', 'زودتر از همه به مدل‌ها و قابلیت‌های تازه') },
    { name: 'تیم کوچک', audience: 'team', price: team(10), billing: 'پرداخت ماهانه · ۱۰ نفر', cta: 'شروع با تیم',
      ...inc('شامل:', 'یک فضای کاری مشترک', '۳ میلیون اعتبار مدل برای هر نفر', 'حافظه و مهارت‌های مشترک', 'مدیریت اعضا و دسترسی‌ها') },
    { name: 'تیم', audience: 'team', price: team(20), billing: 'پرداخت ماهانه · ۲۰ نفر', cta: 'شروع با تیم',
      ...inc('همه‌چیز در تیم کوچک، به‌علاوه:', 'تأیید کارهای حساس توسط مدیر', 'گزارش مصرف هر نفر') },
    { name: 'تیم بزرگ', audience: 'team', price: team(50), billing: 'پرداخت ماهانه · ۵۰ نفر', cta: 'شروع با تیم',
      ...inc('همه‌چیز در تیم، به‌علاوه:', 'چند فضای کاری', 'راه‌اندازی همراه تیم ما') },
    { name: 'سازمان', audience: 'enterprise', price: ent(75), billing: 'پرداخت ماهانه · ۷۵ نفر', cta: 'تماس با فروش', ctaHref: 'mailto:sales@kuru-bot.ir',
      ...inc('شامل:', '۴٫۵ میلیون اعتبار مدل برای هر نفر', 'ورود یکپارچه (SSO) و گزارش فعالیت', 'نگهداری داده طبق سیاست سازمان') },
    { name: 'سازمان بزرگ', audience: 'enterprise', price: ent(150), billing: 'پرداخت ماهانه · ۱۵۰ نفر', cta: 'تماس با فروش', ctaHref: 'mailto:sales@kuru-bot.ir',
      ...inc('همه‌چیز در سازمان، به‌علاوه:', 'مدیر حساب اختصاصی', 'قرارداد سطح خدمات') },
    { name: 'اختصاصی', audience: 'enterprise', price: null, priceNote: 'توافقی', billing: 'بیش از ۱۵۰ نفر', cta: 'تماس با فروش', ctaHref: 'mailto:sales@kuru-bot.ir',
      ...inc('همه‌چیز در سازمان بزرگ، به‌علاوه:', 'اجرا روی زیرساخت خودتان', 'یکپارچه‌سازی اختصاصی') },
  ]
  for (const [i, p] of plans.entries()) {
    const { features, ...rest } = p
    await payload.create({ collection: 'plans', data: { ...rest, order: i, features: features.map((text) => ({ text })) } as never })
  }

  return {
    blockType: 'pricing',
    voiceAvatar: await media('av/05-chef.webp', 'آواتار هم‌تیمی'),
    voiceLabel: 'حالت صوتی',
    listeningText: 'دارم گوش می‌دهم…',
    appsHeading: 'بلند باهاشان حرف بزن. در اپ‌های هر روزت کار می‌کنند.',
    mAppsHeading: 'در اپ‌های هر روزت.',
    mAppsText: '**از دیجی‌کالا تا جیمیل.** هم‌تیمی‌ها با همان اپ‌هایی کار می‌کنند که تو هر روز باز می‌کنی؛ بدون نصب و تنظیم اضافه.',
    voiceLines: [
      { who: 'مدیر ایمیل', text: 'ایمیل‌های امروز رو از {Gmail} بخون، خلاصه‌ش رو توی {Notion} بنویس و جلسه‌ی فردا رو توی {Google Calendar} بذار.' },
      { who: 'حسابداری', text: 'سفارش‌های امروز {دیجی‌کالا} رو دربیار، توی {Google Sheets} جدولش کن و ناهار تیم رو از {اسنپ‌فود} سفارش بده.' },
      { who: 'تست‌کننده', text: 'باگ‌های باز {GitHub} رو مرتب کن، برای هر کدوم یه کارت توی {Trello} بساز و طراحش رو از {Figma} خبر کن.' },
    ],
    voiceBrands: [{ name: 'دیجی‌کالا', logo: '/brands/digikala.webp' }, { name: 'اسنپ‌فود', logo: '/brands/snappfood.webp' }],
    heading: 'قیمت‌ها',
    subheading: 'با پلن کوچک شروع کن و هر وقت کار بیشتر شد، ارتقا بده. بدون قرارداد، لغو در هر زمان.',
    tabPersonal: 'شخصی', tabTeam: 'تیم', tabEnterprise: 'سازمان',
    soon: { tabs: ['team', 'enterprise'], eyebrow: 'به‌زودی',
      title: 'به‌زودی با قیمت مناسب برمی‌گردیم.',
      text: 'پلن‌های تیمی و سازمانی کورو را با قیمتی مناسب و خدماتی حرفه‌ای و درخور کارت آماده می‌کنیم. برای این‌که اولین نفر باخبر شوی، با ما در تماس باش.',
      label: 'با ما در تماس باش', href: '/contact?topic=فروش سازمانی' },
    unit: 'میلیون تومان / ماه',
    bar: { figure: await media('k4.webp', ''), text: 'از قبل اشتراک تیمی یا سازمانی داری؟', muted: 'کورو در پلن تو هست.', label: 'ورود با حساب تیمی', href: APP_URL },
  }
}
export default seed
