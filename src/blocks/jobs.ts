import type { Block } from 'payload'

/** Section: Jobs (هر هم‌تیمی یک شغل). Tabs come from the bots collection (inJobs). */
export const JobsBlock: Block = {
  slug: 'jobs',
  labels: { singular: 'شغل هم‌تیمی‌ها', plural: 'شغل هم‌تیمی‌ها' },
  fields: [
    { name: 'heading', label: 'تیتر', type: 'text' },
    { name: 'text', label: 'متن کوتاه زیر تیتر', type: 'textarea' },
    { name: 'ctaPrefix', label: 'متن دکمه (پیش از نام)', type: 'text', defaultValue: 'ساختن هم‌تیمی' },
    { name: 'ctaHref', label: 'لینک دکمه', type: 'text', defaultValue: '#download' },
    {
      type: 'collapsible', label: 'گوشی', fields: [
        { name: 'listTitle', label: 'عنوان فهرست گفت‌وگوها', type: 'text' },
        { name: 'placeholder', label: 'متن جای‌خالی ورودی ({name} = نام)', type: 'text' },
        { name: 'computerLabel', label: 'برچسب کار روی کامپیوتر', type: 'text' },
        { name: 'approveLabel', label: 'دکمه‌ی تأیید', type: 'text' },
        { name: 'editLabel', label: 'دکمه‌ی تغییر', type: 'text' },
        { name: 'editMessage', label: 'پیام کاربر بعد از «تغییر»', type: 'text' },
        { name: 'editReply', label: 'جواب هم‌تیمی بعد از «تغییر»', type: 'text' },
        { name: 'reply', label: 'جواب هم‌تیمی به پیام تایپ‌شده', type: 'text' },
      ],
    },
  ],
}
