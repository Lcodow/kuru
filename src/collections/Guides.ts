import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

const publicRead = { read: () => true }

export const Guides: CollectionConfig = {
  slug: 'guides',
  hooks: collectionHooks,
  labels: { singular: 'راهنما', plural: 'راهنماها' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'audience', 'slug', 'order'] },
  access: publicRead,
  defaultSort: 'order',
  fields: [
    { name: 'title', label: 'عنوان (روی تصویر کارت)', type: 'text', required: true },
    { name: 'slug', label: 'نشانی', type: 'text', required: true, unique: true, index: true },
    { name: 'audience', label: 'برچسب مخاطب', type: 'text' },
    { name: 'color', label: 'رنگ کارت', type: 'text', defaultValue: '#2f5bd3' },
    { name: 'closeup', label: 'تصویر نزدیک چهره', type: 'upload', relationTo: 'media' },
    { name: 'figure', label: 'کاراکتر کامل (اختیاری)', type: 'upload', relationTo: 'media' },
    { name: 'summary', label: 'خلاصه', type: 'textarea' },
    { name: 'day', label: 'گزارش یک روز (کارت صفحه‌ی اصلی)', type: 'array', maxRows: 4, fields: [{ name: 'time', label: 'ساعت', type: 'text' }, { name: 'text', label: 'کار', type: 'text', required: true }] },
    { name: 'body', label: 'متن کامل', type: 'richText' },
    { name: 'order', label: 'ترتیب', type: 'number', defaultValue: 0 },
  ],
}
