import type { Block } from 'payload'

/** Section: Guides. Cards come from the «راهنماها» collection. */
export const GuidesBlock: Block = {
  slug: 'guides',
  labels: { singular: 'راهنماها', plural: 'راهنماها' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text' },
    { name: 'text', label: 'متن زیر تیتر', type: 'text' },
    { name: 'limit', label: 'حداکثر تعداد کارت', type: 'number', defaultValue: 5 },
    {
      name: 'more', label: 'دکمه‌ی پایین', type: 'group',
      fields: [
        { name: 'label', label: 'متن', type: 'text' },
        { name: 'href', label: 'لینک', type: 'text' },
      ],
    },
    { name: 'prevLabel', label: 'برچسب دکمه‌ی قبلی (دسترسی)', type: 'text', defaultValue: 'راهنمای قبلی' },
    { name: 'nextLabel', label: 'برچسب دکمه‌ی بعدی (دسترسی)', type: 'text', defaultValue: 'راهنمای بعدی' },
  ],
}
