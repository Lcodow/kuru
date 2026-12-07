import type { CollectionConfig } from 'payload'

/** Contact-form submissions. Anyone may create one; only signed-in admins can read them. */
export const Messages: CollectionConfig = {
  slug: 'messages',
  labels: { singular: 'پیام تماس', plural: 'پیام‌های تماس' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'topic', 'createdAt'] },
  access: {
    create: () => true,
    read: ({ req }) => !!req.user,
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  fields: [
    { name: 'name', label: 'نام', type: 'text', required: true, maxLength: 120 },
    { name: 'email', label: 'ایمیل', type: 'email', required: true },
    { name: 'company', label: 'شرکت', type: 'text', maxLength: 160 },
    { name: 'topic', label: 'موضوع', type: 'text', maxLength: 80 },
    { name: 'message', label: 'پیام', type: 'textarea', required: true, maxLength: 4000 },
    { name: 'page', label: 'صفحه', type: 'text', admin: { readOnly: true } },
  ],
}
