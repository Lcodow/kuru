import type { Block } from 'payload'

/** Section: Message — dark card with copy + a big character bleeding out of the top. */
export const MessageBlock: Block = {
  slug: 'message',
  labels: { singular: 'پیام به هم‌تیمی', plural: 'پیام به هم‌تیمی' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text' },
    { name: 'text', label: 'متن', type: 'textarea' },
    { name: 'figure', label: 'تصویر کاراکتر', type: 'upload', relationTo: 'media' },
    { name: 'figureAlt', label: 'متن جایگزین تصویر', type: 'text' },
    { name: 'bubble', label: 'حباب گفت‌وگو (هنگام کلیک)', type: 'text', defaultValue: 'سلام!' },
  ],
}
