import type { Block, Field } from 'payload'

const mobileOnly: Field = { name: 'device', label: 'نمایش در', type: 'select', defaultValue: 'mobile', options: [{ label: 'همه', value: 'all' }, { label: 'فقط دسکتاپ', value: 'desktop' }, { label: 'فقط موبایل', value: 'mobile' }] }

/** Phone: say (or tap) a task; the matching agent answers in a chat. Uses the phone's speech recognition. */
export const MobileAskBlock: Block = {
  slug: 'mobileAsk', labels: { singular: 'موبایل: بگو چه کار داری', plural: 'موبایل: بگو چه کار داری' },
  fields: [
    mobileOnly,
    { name: 'heading', label: 'تیتر', type: 'text', required: true },
    { name: 'text', label: 'توضیح', type: 'textarea' },
    { name: 'micLabel', label: 'برچسب دکمه‌ی میکروفون', type: 'text', defaultValue: 'نگه دار و بگو' },
    { name: 'listening', label: 'متن در حال شنیدن', type: 'text', defaultValue: 'دارم گوش می‌دهم…' },
    { name: 'orTap', label: 'متن بالای پیشنهادها', type: 'text', defaultValue: 'یا یکی را انتخاب کن' },
    {
      name: 'prompts', label: 'درخواست‌های نمونه', type: 'array', minRows: 1, maxRows: 6,
      admin: { description: 'کلمه‌های کلیدی کمک می‌کنند حرف کاربر به درخواست درست برسد.' },
      fields: [
        { name: 'ask', label: 'درخواست', type: 'text', required: true },
        { name: 'keywords', label: 'کلمه‌های کلیدی (با ویرگول)', type: 'text' },
        { name: 'agent', label: 'نام هم‌تیمی‌ای که جواب می‌دهد', type: 'text', required: true },
        { name: 'replies', label: 'جواب‌ها (هر خط یک پیام)', type: 'textarea', required: true },
      ],
    },
    { name: 'fallback', label: 'جواب وقتی حرف کاربر به هیچ درخواستی نخورد', type: 'text', defaultValue: 'این را هم می‌شود سپرد. در اپ کورو یک هم‌تیمی برایش بساز.' },
  ],
}

/** Phone: a notification slides in; approving it (with a vibration) finishes the job. */
export const MobileApproveBlock: Block = {
  slug: 'mobileApprove', labels: { singular: 'موبایل: تأیید از گوشی', plural: 'موبایل: تأیید از گوشی' },
  fields: [
    mobileOnly,
    { name: 'heading', label: 'تیتر', type: 'text', required: true },
    { name: 'text', label: 'توضیح', type: 'textarea' },
    { name: 'agent', label: 'نام هم‌تیمی', type: 'text', required: true },
    { name: 'title', label: 'عنوان اعلان', type: 'text', required: true },
    { name: 'body', label: 'متن اعلان', type: 'textarea', required: true },
    { name: 'approve', label: 'دکمه‌ی تأیید', type: 'text', defaultValue: 'تأیید' },
    { name: 'later', label: 'دکمه‌ی بعداً', type: 'text', defaultValue: 'بعداً' },
    { name: 'done', label: 'پیام بعد از تأیید', type: 'text', required: true },
    { name: 'replay', label: 'دکمه‌ی دوباره', type: 'text', defaultValue: 'دوباره نشانم بده' },
  ],
}

/** Phone: install to the home screen, the store button for this phone, and the share sheet. */
export const MobileInstallBlock: Block = {
  slug: 'mobileInstall', labels: { singular: 'موبایل: پایان صفحه و پنجره‌ی نصب', plural: 'موبایل: پایان صفحه و پنجره‌ی نصب' },
  fields: [
    mobileOnly,
    { name: 'heading', label: 'تیتر', type: 'text', required: true },
    { name: 'text', label: 'توضیح', type: 'textarea' },
    { name: 'places', label: 'جاهایی که کورو هست (پایان صفحه، یکی‌یکی روشن می‌شوند)', type: 'array', fields: [{ name: 'text', label: 'متن', type: 'text', required: true }] },
    { name: 'cta', label: 'دکمه‌ی پایان صفحه (پنجره‌ی نصب را باز می‌کند)', type: 'text', defaultValue: 'دانلود کورو' },
    { name: 'sheetTitle', label: 'تیتر پنجره‌ی نصب', type: 'text', defaultValue: 'کورو را روی گوشی‌ات بیاور' },
    { name: 'store', label: 'دکمه‌ی دانلود (از {device} برای نام گوشی استفاده کن)', type: 'text', defaultValue: 'دانلود کورو | نسخه‌ی {device}' },
    { name: 'storeHref', label: 'لینک دانلود', type: 'text', defaultValue: '#download' },
    { name: 'install', label: 'دکمه‌ی افزودن به صفحه‌ی اصلی', type: 'text', defaultValue: 'افزودن به صفحه‌ی اصلی' },
    { name: 'iosHint', label: 'راهنمای آیفون (افزودن به صفحه‌ی اصلی)', type: 'text', defaultValue: 'در سافاری دکمه‌ی اشتراک را بزن و «Add to Home Screen» را انتخاب کن.' },
    { name: 'share', label: 'دکمه‌ی معرفی به دوست', type: 'text', defaultValue: 'معرفی به یک دوست' },
    { name: 'shareText', label: 'متن اشتراک', type: 'text', defaultValue: 'کورو: هم‌تیمی‌های هوش مصنوعی که کار را تا آخر انجام می‌دهند.' },
    { name: 'copied', label: 'پیام کپی لینک', type: 'text', defaultValue: 'لینک کپی شد' },
  ],
}

export const mobileBlocks = [MobileAskBlock, MobileApproveBlock, MobileInstallBlock]
