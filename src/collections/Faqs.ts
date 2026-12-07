import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

const publicRead = { read: () => true }

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  hooks: collectionHooks,
  labels: { singular: 'سؤال', plural: 'سؤالات' },
  admin: { useAsTitle: 'question' },
  access: publicRead,
  defaultSort: 'order',
  fields: [
    { name: 'question', label: 'سؤال', type: 'text', required: true },
    { name: 'answer', label: 'جواب', type: 'textarea', required: true },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
