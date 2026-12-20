/** Every fixed UI label on the site, by group. The `labels` global is built from this map, so a new key here appears in admin automatically. */
export const LABELS = {
  mobile: {
    label: 'موبایل',
    keys: { now: 'الان', vaultNote: 'از گاوصندوق · مدل مقدارش را نمی‌بیند', chatWith: 'گفت‌وگو با هم‌تیمی', highlights: 'کورو، در یک نگاه.', prev: 'قبلی', next: 'بعدی', play: 'پخش', pause: 'توقف' },
  },
  common: {
    label: 'عمومی',
    keys: {
      skip: 'رفتن به محتوا', footerTagline: 'تیم هوش مصنوعی تو، با کامپیوتر خودش.',
      kuru: 'کورو', you: 'تو', teammate: 'هم‌تیمی', youSay: 'تو می‌گویی', youGet: 'تحویل می‌گیری',
      approve: 'تأیید', change: 'تغییر', approved: '✓ تأیید شد', waitChanges: 'منتظر تغییرات تو',
      allow: 'اجازه می‌دهم', deny: 'رد', replay: 'دوباره ببین', again: 'دوباره', later: 'بعداً', people: '{n} نفر', cardHolder: 'دارنده‌ی کارت', expiry: 'انقضا', moreApps: '+۱٬۵۸۲',
      consentText: 'کورو برای بهتر کردن سایت، بازدیدها را با ابزار آماری خودش (بدون تبلیغات) ثبت می‌کند. اجازه می‌دهی؟', consentAccept: 'قبول می‌کنم', consentDecline: 'نه، ممنون', consentLabel: 'اجازه‌ی کوکی و آمار', trustEnamad: 'نماد اعتماد الکترونیکی', trustSenfi: 'نشان نظام صنفی',
      done: 'انجام شد', waitYou: 'منتظر تأیید تو', planned: 'در برنامه', monthly: 'ماهانه', yearly: 'سالانه',
    },
  },
  app: {
    label: 'دموی اپ و کامپیوتر',
    keys: {
      reply1: 'باشه، رویش کار می‌کنم و نتیجه را همین‌جا می‌فرستم.', reply2: 'گرفتم. اگر جایی تأیید لازم شد خبرت می‌کنم.', reply3: 'شروع کردم. چند دقیقه طول می‌کشد.',
      changeAsk: 'باشه، بگو چه چیزی را عوض کنم.', waitingYou: 'منتظر تأیید توست', connect: 'اتصال ابزارها',
      computer: 'کامپیوتر', working: 'در حال کار', finished: 'تمام شد', inControl: 'کنترل دست توست',
      takeControl: 'کنترل را بگیر', giveBack: 'پس بده به هم‌تیمی', now: 'الان',
    },
  },
  assistant: {
    label: 'دموی دستیار شخصی',
    keys: {
      name: 'دستیار تو', jobDone: 'کار تمام شد', working: 'در حال کار…', online: 'آنلاین',
      empty: 'یکی از درخواست‌های بالا را انتخاب کن تا دستیار شروع کند.', stop: 'نه، دست نگه دار',
      declined: 'باشد، کاری انجام ندادم. هر وقت خواستی ادامه می‌دهم.', remembered: 'به خاطر سپردم:', scheduled: 'زمان‌بندی شد:',
      live: 'زنده', waitAsk: 'منتظر درخواست تو', handsOn: 'کنترل دست توست؛ دستیار صبر می‌کند.',
      steps: '{done} از {n} قدم', returnControl: 'برگرداندن کنترل',
    },
  },
  personal: {
    label: 'صفحه‌ی شخصی',
    keys: { allDay: 'همه‌ی روز', kuruWork: 'کارهای کورو', yourTime: 'وقت خودت' },
  },
  teams: {
    label: 'تیم‌ها و سازمانی',
    keys: {
      relayIdle: 'یک اتفاق را انتخاب کن تا ببینی کار چطور بین هم‌تیمی‌ها می‌چرخد.', relayRunning: 'کار در حال چرخیدن بین هم‌تیمی‌هاست…',
      inbox: 'شما', human: 'همکار', kuruMate: 'هم‌تیمی کورو', teamSum: '{people} همکار · {kuru} هم‌تیمی کورو',
      poolSplit: '{n}٪ تقسیم شده', cap: 'سقف {n}٪',
      topUse: 'بیشترین مصرف این دوره', member: 'عضو', role: 'نقش', limit: 'سقف',
      mateOf: 'هم‌تیمی {role}', workAll: 'همه', workOn: 'در جریان', workDone: 'تحویل شد', workDoneTab: 'تحویل‌شده', withMate: 'و هم‌تیمی {role}', workFilter: 'وضعیت کارها', mateArrives: 'با هم‌تیمی {role} می‌آید', newMate: 'همکار تازه', periodStart: 'شروع دوره', today: 'امروز', renewal: 'تمدید', activeSeats: 'صندلی فعال در تمدید بعدی', seatOn: 'فعال', seatNew: 'تازه، همین حالا', seatLeaving: 'تا تمدید بعدی',
    },
  },
  contact: {
    label: 'فرم تماس',
    keys: {
      name: 'نام و نام خانوادگی', email: 'ایمیل کاری', company: 'شرکت', optional: '(اختیاری)', topic: 'موضوع', message: 'پیام',
      errName: 'نامت را بنویس.', errEmail: 'یک ایمیل درست بنویس؛ مثل name@company.com', errMessage: 'پیام کمی کوتاه است؛ دست‌کم ده حرف.',
      errSend: 'پیام فرستاده نشد. اتصال را بررسی کن و دوباره امتحان کن.', another: 'فرستادن پیام دیگر',
    },
  },
  pricing: {
    label: 'قیمت‌ها و دانلود',
    keys: {
      quarterly: 'سه‌ماهه', payMonthly: 'پرداخت ماهانه', payQuarterly: 'پرداخت سه‌ماهه', payYearly: 'پرداخت سالانه',
      pick: 'پیشنهاد ما', off: '{n}٪ تخفیف', payable: 'قابل پرداخت', forYear: 'برای یک سال', forQuarter: 'برای سه ماه',
      million: 'میلیون تومان', saving: '{n} میلیون صرفه‌جویی', version: 'نسخه‌ی {v}',
      mac: 'مک', windows: 'ویندوز', linux: 'لینوکس', ios: 'آیفون', android: 'اندروید',
    },
  },
  guides: {
    label: 'کارت‌های راهنما (صفحه‌ی اصلی)',
    keys: { today: 'گزارش امروز', team: 'تیم {team}', full: 'راهنمای کامل', doneCount: '{n} کار انجام شد', prev: 'قبلی', next: 'بعدی' },
  },
} as const

export type LabelGroup = keyof typeof LABELS
export type LabelKey = { [G in LabelGroup]: `${G}.${keyof (typeof LABELS)[G]['keys'] & string}` }[LabelGroup]
