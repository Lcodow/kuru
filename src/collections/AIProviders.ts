import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

const publicRead = { read: () => true }

export const AIProviders: CollectionConfig = {
  slug: 'ai-providers',
  hooks: collectionHooks,
  labels: { singular: 'سرویس هوش مصنوعی', plural: 'سرویس‌های هوش مصنوعی' },
  admin: { useAsTitle: 'name' },
  access: publicRead,
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'نام', type: 'text', required: true },
    { name: 'logo', label: 'لوگو', type: 'upload', relationTo: 'media' },
    {
      name: 'mono',
      label: 'لوگوی سفید تک‌رنگ (روی کاشی روشن تیره نمایش داده شود)',
      type: 'checkbox',
      defaultValue: false,
    },
    { name: 'order', label: 'ترتیب', type: 'number', defaultValue: 0 },
  ],
}
