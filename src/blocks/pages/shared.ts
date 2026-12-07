import type { Field } from 'payload'

export const cta = (name: string, label: string): Field => ({
  name, label, type: 'group',
  fields: [{ name: 'label', label: 'متن', type: 'text' }, { name: 'href', label: 'لینک', type: 'text' }],
})
export const heading: Field = { name: 'heading', label: 'تیتر', type: 'text' }
export const intro: Field = { name: 'text', label: 'توضیح کوتاه', type: 'textarea' }
export const anchor: Field = { name: 'anchor', label: 'شناسه‌ی لنگر (برای لینک #)', type: 'text' }

const CHARS = ['01-artist', '02-engineer', '03-musician', '04-lawyer', '05-chef', '06-gardener', '07-programmer', '09-photographer', '10-astronomer', '11-teacher', '12-writer', '13-fitness-coach', '14-gamer', '15-explorer']
/** Which KURU character (its 8 poses live in /public/poses). */
export const character: Field = { name: 'character', label: 'کاراکتر (برای ژست‌ها)', type: 'select', options: CHARS.map((c) => ({ label: c, value: c })) }
