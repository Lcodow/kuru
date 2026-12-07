import type { Block } from 'payload'

/** Section 4: KURU's six features as an irregular (bento) grid of cards, each with a live mini demo. */
export const ManyBotsBlock: Block = {
  slug: 'manyBots',
  labels: { singular: 'امکانات (شبکه‌ی کارت‌ها)', plural: 'امکانات' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text' },
    { name: 'intro', label: 'متن معرفی', type: 'textarea' },
    { name: 'mobileHeading', label: 'تیتر موبایل', type: 'text' },
    { name: 'mobileIntro', label: 'متن معرفی موبایل', type: 'textarea', admin: { description: 'بخش داخل **…** پررنگ می‌شود.' } },
    {
      name: 'cards', label: 'کارت‌ها', type: 'array',
      labels: { singular: 'کارت', plural: 'کارت‌ها' },
      fields: [
        { name: 'label', label: 'نام قابلیت', type: 'text' },
        { name: 'title', label: 'تیتر', type: 'text', required: true },
        { name: 'text', label: 'متن', type: 'textarea' },
        { name: 'mobileTitle', label: 'تیتر موبایل (کوتاه)', type: 'text', admin: { description: 'روی گوشی به‌جای تیتر نمایش داده می‌شود؛ یک خط.' } },
        { name: 'mobileText', label: 'متن موبایل (کوتاه)', type: 'textarea', admin: { description: 'روی گوشی به‌جای «متن». بخش داخل **…** پررنگ.' } },
        { name: 'bullets', label: 'نکته‌ها (هر خط یکی)', type: 'textarea' },
        { name: 'tagline', label: 'جمله‌ی پایانی', type: 'text' },
        {
          name: 'size', label: 'اندازه در شبکه', type: 'select', defaultValue: 'narrow',
          admin: { description: 'برای ردیف‌های متعادل، در هر ردیف یک «پهن» و یک «باریک» بگذار (۷ + ۵).' },
          options: [
            { label: 'پهن (۷ از ۱۲ ستون)', value: 'wide' },
            { label: 'باریک (۵ از ۱۲ ستون)', value: 'narrow' },
            { label: 'یک‌سوم (۴ ستون)', value: 'normal' },
            { label: 'بلند (۵ ستون، دو ردیف)', value: 'tall' },
          ],
        },
        {
          name: 'visual', label: 'نمایش زنده', type: 'select', required: true, defaultValue: 'computer',
          options: [
            { label: 'تیم و منشن‌ها', value: 'team' },
            { label: 'کامپیوتر هم‌تیمی', value: 'computer' },
            { label: 'حافظه‌ی ماندگار', value: 'recall' },
            { label: 'کار زمان‌بندی‌شده', value: 'schedule' },
            { label: 'گاوصندوق و تأیید', value: 'vault' },
            { label: 'فضای سازمانی', value: 'org' },
            { label: 'یاد دادن با ضبط', value: 'teach' },
            { label: 'جلسه‌ی تصویری', value: 'meet' },
            { label: 'تماس تلفنی', value: 'call' },
          ],
        },
        {
          name: 'lines', label: 'متن‌های نمایش (هر خط یک مورد)', type: 'textarea',
          admin: { description: 'تیم: «نام|پیام» در هر خط. کامپیوتر: متن کارت. حافظه: «متن|برچسب» در هر خط. زمان‌بندی: «عنوان|وضعیت». گاوصندوق: کارت | عنوان درخواست | سایت | اجازه | رد | دارنده‌ی کارت | انقضا. جلسه: عنوان، بعد «نام|جمله» در هر خط. سازمان: تحویل | برچسب‌ها.' },
        },
        { name: 'people', label: 'نام آدم‌های جلسه (هر خط یکی، به ترتیب تصویرها)', type: 'textarea' },
        { name: 'images', label: 'تصویرها (برای جلسه)', type: 'upload', relationTo: 'media', hasMany: true },
      ],
    },
  ],
}
