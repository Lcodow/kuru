import { colorOf } from './palette'
// Teammates shown in the hero app and elsewhere. Edit freely; `pnpm seed` reloads them.
export type Msg = { kind: 'day' | 'me' | 'bot' | 'card' | 'computer' | 'done'; text?: string; via?: string; cardLabel?: string; cardTitle?: string; cardLines?: string }
export const bots: Array<{ name: string; role: string; av: string; tint: string; status: string; inHero?: boolean; inJobs?: boolean; jobTitle?: string; jobText?: string; script: Msg[] }> = [
  {
    name: 'حسابداری', role: 'Accounting', av: '04-lawyer', tint: colorOf('04-lawyer')!, status: 'فاکتور ۰۴۱۲ به‌صورت PDF ارسال شد.', 
    jobTitle: 'فاکتورها و دفترها، شبانه انجام می‌شود.',
    jobText: 'اپ حسابداری‌ات را باز می‌کند، فاکتور را از روی شیت پر می‌کند، PDF می‌گیرد و برایت می‌فرستد. هر مورد غیرعادی را برای تأیید تو نگه می‌دارد.',
    script: [
      { kind: 'day', text: '۱۷:۱۹' },
      { kind: 'me', text: 'یک فاکتور ۱۲ میلیونی برای مشاوره‌ی فروردین راوی بساز و برایم بفرست.', via: 'از تلگرام' },
      { kind: 'bot', text: 'Numbers را روی کامپیوترت باز می‌کنم. از قالب ماه قبل و نرخی که برای راوی یادم هست استفاده می‌کنم.' },
      { kind: 'computer', text: 'وارد حساب‌هایت می‌شوم تا شماره‌ی فاکتور را بزنم.' },
      { kind: 'card', cardLabel: 'پیش‌نویس · منتظر تأیید تو', cardTitle: 'فاکتور ۰۴۱۲ · راوی شارما', cardLines: 'مشاوره‌ی فروردین · ۱۲٬۰۰۰٬۰۰۰ · سررسید ۱۵ روز دیگر\nخروجی PDF و ارسال در تلگرام.' },
      { kind: 'me', text: 'خوبه، بفرست' },
      { kind: 'done', text: 'فاکتور ۰۴۱۲ به‌صورت PDF ارسال شد.' },
    ],
  },
  {
    name: 'مدیر دفتر', role: 'Chief of Staff', av: '11-teacher', tint: colorOf('11-teacher')!, status: 'سالن رزرو شد، تأیید ارسال شد.', 
    jobTitle: 'یک خلاصه در روز، با یک تیم پشتش.',
    jobText: 'رشته‌پیام‌های همه‌ی هم‌تیمی‌ها را می‌خواند، کار را بینشان پخش می‌کند و فقط چیزی را به تو می‌گوید که به تو نیاز دارد.',
    script: [
      { kind: 'day', text: 'دیروز' },
      { kind: 'me', text: 'برای جلسه‌ی پنجشنبه یک سالن برای ۱۲ نفر پیدا کن' },
      { kind: 'bot', text: 'سه سالن نزدیک دفتر خالی است. ارزان‌ترینش پروژکتور هم دارد. رزروش کنم؟' },
      { kind: 'card', cardLabel: 'رزرو · منتظر تأیید تو', cardTitle: 'سالن نارنج · پنجشنبه ۱۰ تا ۱۲', cardLines: '۱۲ نفر · پروژکتور و قهوه\nدعوت‌نامه برای تیم ارسال می‌شود.' },
      { kind: 'me', text: 'آره رزرو کن' },
      { kind: 'done', text: 'سالن رزرو شد و دعوت‌نامه‌ها رفت.' },
    ],
  },
  {
    name: 'مدیر ایمیل', role: 'Inbox Manager', av: '06-gardener', tint: colorOf('06-gardener')!, status: 'صندوق خالی شد، ۵ پیش‌نویس آماده است.', 
    jobTitle: 'صندوق خالی، جواب‌ها آماده.',
    jobText: 'ایمیل‌ها را دسته‌بندی و بایگانی می‌کند، جواب‌ها را با لحن خودت می‌نویسد و برای هر چیز مهم منتظر تو می‌ماند.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'bot', text: 'صبح بخیر! ۴۲ ایمیل جدید داشتی. ۳۱ تا را بایگانی کردم و برای ۵ تا جواب نوشتم.' },
      { kind: 'me', text: 'جواب‌ها را نشانم بده' },
      { kind: 'card', cardLabel: '۵ پیش‌نویس · منتظر تأیید تو', cardTitle: 'پاسخ به سارا درباره‌ی قرارداد', cardLines: '«ممنون از پیگیری، نسخه‌ی نهایی تا فردا می‌رسد.»\n+ ۴ پیش‌نویس دیگر' },
      { kind: 'me', text: 'همه را بفرست' },
      { kind: 'done', text: 'صندوق ورودی خالی شد.' },
    ],
  },
  {
    name: 'پژوهشگر', role: 'Research', av: '10-astronomer', tint: colorOf('10-astronomer')!, status: 'گزارش بازار آماده است.', 
    jobTitle: 'گزارش کامل، تا صبح روی میزت.',
    jobText: 'جستجو می‌کند، می‌خواند و مقایسه می‌کند؛ بعد یک گزارش کوتاه با لینک همه‌ی منابع تحویل می‌دهد.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'درباره‌ی رقبای اصلی‌مان یک گزارش کوتاه بنویس' },
      { kind: 'bot', text: 'دارم ۲۴ منبع را می‌خوانم. تا چند دقیقه‌ی دیگر خلاصه را می‌فرستم.' },
      { kind: 'done', text: 'گزارش دو صفحه‌ای با لینک همه‌ی منابع آماده است.' },
    ],
  },
  {
    name: 'استخدام', role: 'Talent Scout', av: '15-explorer', tint: colorOf('15-explorer')!, status: '۳ معرفی نوشته شد، منتظر تأیید توست.', inHero: false,
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'bot', text: 'برای موقعیت طراح ارشد ۳ نفر خوب پیدا کردم و برای هرکدام پیام معرفی نوشتم.' },
      { kind: 'card', cardLabel: '۳ پیام · منتظر تأیید تو', cardTitle: 'معرفی به نیلوفر، آرش و مینا', cardLines: 'هر پیام با نمونه‌کار خودشان شخصی شده.' },
      { kind: 'me', text: 'عالیه، بفرست' },
      { kind: 'done', text: '۳ پیام ارسال شد.' },
    ],
  },
  {
    name: 'مدیر هزینه‌ها', role: 'Expense Manager', av: '05-chef', tint: colorOf('05-chef')!, status: 'گزارش ثبت شد. ۹ رسید.', inHero: false,
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'رسیدهای سفر مشهد را ثبت کن' },
      { kind: 'bot', text: '۹ رسید از تلگرام و ایمیل پیدا کردم. جمع کل ۴٬۸۰۰٬۰۰۰ تومان.' },
      { kind: 'done', text: 'گزارش هزینه ثبت شد. ۹ رسید.' },
    ],
  },
  {
    name: 'شبکه‌های اجتماعی', role: 'Social Media', av: '01-artist', tint: colorOf('01-artist')!, status: '۴ پست برای این هفته زمان‌بندی شد.', 
    jobTitle: 'پست‌های یک هفته، زمان‌بندی‌شده.',
    jobText: 'با لحن برندت می‌نویسد، تصویرها را آماده می‌کند و بعد از تأیید تو زمان‌بندی می‌کند.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'برای معرفی نسخه‌ی جدید ۴ پست آماده کن' },
      { kind: 'card', cardLabel: '۴ پست · منتظر تأیید تو', cardTitle: 'شنبه تا سه‌شنبه · ساعت ۱۰ صبح', cardLines: 'متن و تصویر هر پست آماده است.' },
      { kind: 'me', text: 'زمان‌بندی کن' },
      { kind: 'done', text: '۴ پست برای این هفته زمان‌بندی شد.' },
    ],
  },
  {
    name: 'تست‌کننده', role: 'Bug Triage', av: '07-programmer', tint: colorOf('07-programmer')!, status: '۲ باگ پیدا شد، اسکرین‌شات‌ها پیوست است.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'bot', text: 'نسخه‌ی ۲.۴ را کامل تست کردم. دو مشکل پیدا شد: دکمه‌ی پرداخت در موبایل و خروجی اکسل.' },
      { kind: 'computer', text: 'مسیر پرداخت را دوباره اجرا می‌کنم تا اسکرین‌شات بگیرم.' },
      { kind: 'done', text: '۲ گزارش باگ با اسکرین‌شات ثبت شد.' },
    ],
  },
  // ── personal teammates: the phone demo is theirs; three also sit in the Mac demo
  {
    name: 'سفر', role: 'Travel', av: '09-photographer', tint: colorOf('09-photographer')!, status: 'بلیت جمعه گرفته شد، در تلگرام است.', inJobs: true,
    jobTitle: 'از بلیت تا هتل، با یک پیام.',
    jobText: 'سایت‌های فروش بلیت و هتل را می‌گردد، ترجیح‌های تو را یادش هست و فقط برای پرداخت سراغت می‌آید.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'برای جمعه بلیت قطار مشهد بگیر، مثل دفعه‌ی قبل', via: 'از تلگرام' },
      { kind: 'bot', text: 'یادم هست کوپه‌ی چهارنفره و حرکت صبح را دوست داری. سایت فروش بلیت را باز می‌کنم.' },
      { kind: 'computer', text: 'قطارهای جمعه را مقایسه می‌کنم.' },
      { kind: 'card', cardLabel: 'خرید · منتظر تأیید تو', cardTitle: 'قطار جمعه · ساعت ۸ صبح', cardLines: 'کوپه‌ی چهارنفره · واگن ۳\nپرداخت با کارت •••• ۴۲۴۲' },
      { kind: 'me', text: 'بخر' },
      { kind: 'done', text: 'بلیت گرفته شد و پنجشنبه شب یادت می‌اندازم.' },
    ],
  },
  {
    name: 'خانه و قبض‌ها', role: 'Home', av: '03-musician', tint: colorOf('03-musician')!, status: 'قبض برق پرداخت شد، رسیدش ذخیره شد.', inJobs: true,
    jobTitle: 'هیچ قبضی دیر نمی‌شود.',
    jobText: 'سررسید قبض‌ها، اجاره و شارژ ساختمان را یادش می‌ماند، پیش از موعد خبرت می‌کند و با تأیید تو پرداخت می‌کند.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'bot', text: 'قبض برق این ماه آمده و پس‌فردا سررسید می‌شود. ۴۲۰ هزار تومان، کمی بیشتر از ماه قبل.' },
      { kind: 'card', cardLabel: 'پرداخت · منتظر تأیید تو', cardTitle: 'قبض برق · ۴۲۰٬۰۰۰ تومان', cardLines: 'سررسید پس‌فردا\nرسید در پوشه‌ی قبض‌ها ذخیره می‌شود.' },
      { kind: 'me', text: 'پرداخت کن' },
      { kind: 'done', text: 'قبض برق پرداخت شد، رسیدش ذخیره شد.' },
    ],
  },
  {
    name: 'سلامت', role: 'Health', av: '13-fitness-coach', tint: colorOf('13-fitness-coach')!, status: 'نوبت دندان‌پزشکی سه‌شنبه ساعت ۱۷.', inJobs: true,
    jobTitle: 'نوبت، دارو و تمرین، سر وقت.',
    jobText: 'نوبت دکتر می‌گیرد، یادآوری دارو را می‌چیند و برنامه‌ی تمرین هفته را با تقویمت جور می‌کند.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'یک نوبت دندان‌پزشکی برای هفته‌ی بعد بگیر، عصر باشه' },
      { kind: 'computer', text: 'سامانه‌ی نوبت‌دهی مطب را باز می‌کنم.' },
      { kind: 'bot', text: 'سه‌شنبه ساعت ۱۷ خالی است و با تقویمت تداخل ندارد. رزروش کنم؟' },
      { kind: 'me', text: 'آره' },
      { kind: 'done', text: 'نوبت سه‌شنبه ساعت ۱۷ گرفته شد و در تقویمت است.' },
    ],
  },
  {
    name: 'خرید', role: 'Shopping', av: '14-gamer', tint: colorOf('14-gamer')!, status: 'سبد هفته آماده‌ی تحویل جمعه است.', inHero: false, inJobs: true,
    jobTitle: 'خرید هفته، بدون گشتن.',
    jobText: 'فهرست خرید را از پیام‌ها و یادداشت‌هایت جمع می‌کند، قیمت‌ها را مقایسه می‌کند و سبد را برای تأیید تو می‌چیند.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'خرید این هفته را از فهرست یخچال سفارش بده' },
      { kind: 'bot', text: '۱۴ قلم در فهرست است. دو فروشگاه را مقایسه کردم؛ یکی ۸۰ هزار تومان ارزان‌تر است.' },
      { kind: 'card', cardLabel: 'سفارش · منتظر تأیید تو', cardTitle: 'سبد هفته · ۱۴ قلم', cardLines: '۱٬۸۶۰٬۰۰۰ تومان · تحویل جمعه صبح' },
      { kind: 'me', text: 'سفارش بده' },
      { kind: 'done', text: 'سفارش ثبت شد، جمعه صبح می‌رسد.' },
    ],
  },
  {
    name: 'یادگیری', role: 'Learning', av: '12-writer', tint: colorOf('12-writer')!, status: 'برنامه‌ی مطالعه‌ی این هفته در تقویم است.', inHero: false, inJobs: true,
    jobTitle: 'هر روز کمی، بی‌آنکه یادت برود.',
    jobText: 'برای زبان، کنکور یا هر مهارتی برنامه می‌چیند، جلسه‌ها را در تقویم می‌گذارد و هر شب یک مرور کوتاه می‌فرستد.',
    script: [
      { kind: 'day', text: 'امروز' },
      { kind: 'me', text: 'می‌خوام تا عید آیلتس ۷ بگیرم، برنامه بچین' },
      { kind: 'bot', text: 'سیزده هفته وقت داری. هر روز ۴۵ دقیقه، با تمرکز بیشتر روی رایتینگ.' },
      { kind: 'done', text: 'برنامه در تقویمت است؛ هر شب ساعت ۲۲ مرور روز را می‌فرستم.' },
    ],
  },
]
