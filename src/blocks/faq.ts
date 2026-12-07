import type { Block } from 'payload'

/** Section: FAQ (questions come from the «سؤالات» collection). */
export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'سؤالات پرتکرار', plural: 'سؤالات پرتکرار' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text' },
    { name: 'intro', label: 'توضیح کوتاه زیر تیتر', type: 'textarea' },
    { name: 'figure', label: 'تصویر کنار سؤال‌ها', type: 'upload', relationTo: 'media' },
    { name: 'contactLabel', label: 'متن لینک تماس', type: 'text' },
    { name: 'contactHref', label: 'لینک تماس', type: 'text' },
  ],
}
