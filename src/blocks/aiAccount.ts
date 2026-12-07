import type { Block } from 'payload'

/** Section: your own AI account — logo marquee + three short notes. */
export const AiAccountBlock: Block = {
  slug: 'aiAccount',
  labels: { singular: 'حساب هوش مصنوعی', plural: 'حساب هوش مصنوعی' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text', required: true },
    { name: 'mobileHeading', label: 'تیتر موبایل (کوتاه)', type: 'text' },
    { name: 'mobileText', label: 'متن موبایل (سه خط)', type: 'textarea', admin: { description: 'بخش داخل **…** پررنگ می‌شود.' } },
    {
      name: 'columns',
      label: 'ستون‌ها',
      type: 'array',
      maxRows: 3,
      fields: [{ name: 'text', label: 'متن', type: 'textarea', required: true }],
    },
  ],
}
