import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  hooks: collectionHooks,
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'متن جایگزین',

    },
  ],
  upload: true,
}
