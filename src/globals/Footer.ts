import type { GlobalConfig } from 'payload'
import { globalHooks } from '../hooks/revalidate'

const link = [
  { name: 'label', label: 'متن', type: 'text' as const, required: true },
  { name: 'href', label: 'نشانی', type: 'text' as const, required: true },
]

export const Footer: GlobalConfig = {
  slug: 'footer',
  hooks: globalHooks,
  label: 'فوتر',
  access: { read: () => true },
  fields: [
    {
      name: 'cta', label: 'نوار دعوت پایانی', type: 'group',
      fields: [
        { name: 'show', label: 'نمایش', type: 'checkbox', defaultValue: true },
        { name: 'avatars', label: 'کاراکترها', type: 'array', maxRows: 7, fields: [{ name: 'image', label: 'تصویر', type: 'upload', relationTo: 'media', required: true }, { name: 'role', label: 'نقش', type: 'text' }] },
        { name: 'heading', label: 'تیتر', type: 'text' },
        { name: 'text', label: 'متن', type: 'textarea' },
        { name: 'primary', label: 'دکمه‌ی اصلی', type: 'group', fields: link.map((f) => ({ ...f, required: false })) },
        { name: 'secondary', label: 'دکمه‌ی دوم', type: 'group', fields: link.map((f) => ({ ...f, required: false })) },
      ],
    },
    { name: 'logoAlt', label: 'متن جایگزین لوگو', type: 'text', defaultValue: 'کورو' },
    {
      name: 'columns', label: 'ستون‌ها (حداکثر ۳)', type: 'array', maxRows: 3,
      admin: { description: 'فوتر برای سه ستون طراحی شده؛ هر ستون تا ۶ لینک.' },
      fields: [{ name: 'title', label: 'عنوان', type: 'text', required: true }, { name: 'links', label: 'پیوندها', type: 'array', maxRows: 6, fields: link }],
    },
    { name: 'copyright', label: 'کپی‌رایت', type: 'text' },
    { name: 'language', label: 'زبان', type: 'text', defaultValue: 'فارسی' },
    {
      name: 'socials', label: 'شبکه‌های اجتماعی', type: 'array',
      fields: [
        { name: 'network', label: 'شبکه', type: 'select', required: true, options: ['x', 'instagram', 'telegram', 'linkedin', 'github'] },
        { name: 'href', label: 'نشانی', type: 'text', required: true },
      ],
    },
  ],
}
