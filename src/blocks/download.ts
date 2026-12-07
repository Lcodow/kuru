import type { Block } from 'payload'

/** Section: Download. Platform cards + "other devices" modal. */
export const DownloadBlock: Block = {
  slug: 'download',
  labels: { singular: 'دانلود', plural: 'دانلود' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text', defaultValue: 'کورو را دانلود کن' },
    { name: 'text', label: 'متن', type: 'textarea' },
    { name: 'version', label: 'نسخه (مثلاً ۱.۴.۲)', type: 'text' },
    { name: 'buttonLabel', label: 'متن دکمه‌ی دانلود', type: 'text', defaultValue: 'دانلود' },
    { name: 'othersLabel', label: 'عنوان کارت سایر دانلودها', type: 'text', defaultValue: 'سایر دانلودها' },
    { name: 'othersNote', label: 'زیرعنوان کارت سایر دانلودها', type: 'text', defaultValue: 'سایر پلتفرم‌ها و دستگاه‌ها' },
    { name: 'modalTitle', label: 'تیتر پنجره‌ی همه‌ی دستگاه‌ها', type: 'text', defaultValue: 'همه‌ی دستگاه‌ها' },
    { name: 'soonLabel', label: 'برچسب «به‌زودی»', type: 'text', defaultValue: 'به‌زودی' },
    {
      name: 'platforms', label: 'پلتفرم‌ها', type: 'array',
      labels: { singular: 'پلتفرم', plural: 'پلتفرم‌ها' },
      fields: [
        {
          name: 'os', label: 'سیستم‌عامل (برای تشخیص دستگاه)', type: 'select', required: true,
          options: [
            { label: 'macOS', value: 'mac' }, { label: 'Windows', value: 'windows' }, { label: 'Linux', value: 'linux' },
            { label: 'iPhone / iPad', value: 'ios' }, { label: 'Android', value: 'android' },
          ],
        },
        { name: 'name', label: 'نام', type: 'text', required: true },
        { name: 'note', label: 'توضیح کوتاه (نسخه / حجم)', type: 'text' },
        {
          name: 'variants', label: 'نسخه‌ها', type: 'array',
          labels: { singular: 'نسخه', plural: 'نسخه‌ها' },
          fields: [
            { name: 'label', label: 'عنوان', type: 'text', required: true },
            { name: 'note', label: 'توضیح', type: 'text' },
            { name: 'href', label: 'لینک', type: 'text' },
            {
              name: 'arch', label: 'معماری (برای انتخاب خودکار)', type: 'select', defaultValue: 'any',
              options: [{ label: 'همه', value: 'any' }, { label: 'Arm', value: 'arm' }, { label: 'x64', value: 'x64' }],
            },
            { name: 'soon', label: 'به‌زودی', type: 'checkbox', defaultValue: false },
          ],
        },
      ],
    },
  ],
}
