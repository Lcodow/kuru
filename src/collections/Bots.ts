import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

const publicRead = { read: () => true }

/** A KURU teammate: shown in the hero app, the character row and the jobs tabs. */
export const Bots: CollectionConfig = {
  slug: 'bots',
  hooks: collectionHooks,
  labels: { singular: 'هم‌تیمی', plural: 'هم‌تیمی‌ها' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'role', 'order'] },
  access: publicRead,
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'نام', type: 'text', required: true },
    { name: 'role', label: 'نقش', type: 'text' },
    { name: 'order', label: 'ترتیب', type: 'number', defaultValue: 0 },
    { name: 'avatar', label: 'آواتار (گرد)', type: 'upload', relationTo: 'media', required: true },
    { name: 'figure', label: 'کاراکتر کامل', type: 'upload', relationTo: 'media' },
    { name: 'tint', label: 'رنگ هم‌تیمی (hex، برای نمونه‌ی اپ)', type: 'text', defaultValue: '#1f2b3a' },
    { name: 'status', label: 'خط وضعیت در لیست', type: 'text' },
    { name: 'inHero', label: 'در اپ هیرو نشان بده', type: 'checkbox', defaultValue: true },
    { name: 'inJobs', label: 'در بخش «به هر هم‌تیمی یک شغل بده»', type: 'checkbox', defaultValue: false },
    { name: 'jobTitle', label: 'تیتر شغل', type: 'text' },
    { name: 'jobText', label: 'توضیح شغل', type: 'textarea' },
    {
      name: 'script',
      label: 'گفت‌وگو',
      type: 'array',
      fields: [
        {
          name: 'kind', label: 'نوع', type: 'select', required: true, defaultValue: 'bot',
          options: [
            { label: 'زمان/روز', value: 'day' },
            { label: 'پیام من', value: 'me' },
            { label: 'پیام هم‌تیمی', value: 'bot' },
            { label: 'کارت تأیید', value: 'card' },
            { label: 'کامپیوتر (کنترل را بگیر)', value: 'computer' },
            { label: 'انجام شد', value: 'done' },
          ],
        },
        { name: 'text', label: 'متن', type: 'textarea' },
        { name: 'via', label: 'زیرنویس (مثلاً «از تلگرام»)', type: 'text' },
        { name: 'cardLabel', label: 'برچسب کارت', type: 'text' },
        { name: 'cardTitle', label: 'تیتر کارت', type: 'text' },
        { name: 'cardLines', label: 'خطوط کارت (هر خط جدا)', type: 'textarea' },
      ],
    },
  ],
}
