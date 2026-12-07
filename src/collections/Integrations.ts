import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

const publicRead = { read: () => true }

export const Integrations: CollectionConfig = {
  slug: 'integrations',
  hooks: collectionHooks,
  labels: { singular: 'ابزار', plural: 'ابزارها' },
  admin: { useAsTitle: 'name' },
  access: publicRead,
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'category', label: 'دسته', type: 'text' },
    { name: 'logo', type: 'upload', relationTo: 'media', required: true },
    { name: 'inStrip', label: 'نمایش در نوار اپ‌ها', type: 'checkbox', defaultValue: true },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
