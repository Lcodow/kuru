import type { Block } from 'payload'

export const PricingBlock: Block = {
  slug: 'pricing',
  labels: { singular: 'قیمت‌ها', plural: 'قیمت‌ها' },
  fields: [
    {
      type: 'collapsible', label: 'نوار «بلند باهاشان حرف بزن»',
      fields: [
        { name: 'voiceAvatar', label: 'آواتار', type: 'upload', relationTo: 'media' },
        { name: 'voiceLabel', label: 'برچسب دکمه‌ی صدا (برای صفحه‌خوان)', type: 'text', defaultValue: 'حالت صوتی' },
        { name: 'listeningText', label: 'متن در حال گوش دادن', type: 'text', defaultValue: 'دارم گوش می‌دهم…' },
        { name: 'appsHeading', label: 'تیتر', type: 'text' },
        { name: 'mAppsHeading', label: 'موبایل: تیتر کارت اپ‌ها', type: 'text' },
        { name: 'mAppsText', label: 'موبایل: متن کارت اپ‌ها', type: 'textarea' },
        { name: 'voiceLines', label: 'جمله‌های صوتی نمونه', type: 'array', admin: { description: 'نام اپ داخل {آکولاد} با آیکونش نشان داده می‌شود؛ مثل {Gmail}.' }, fields: [
          { name: 'text', label: 'جمله', type: 'textarea', required: true },
          { name: 'who', label: 'نام هم‌تیمی‌ای که جواب می‌دهد', type: 'text' },
        ] },
        { name: 'voiceBrands', label: 'اپ‌های اضافه (نام + آدرس لوگو)', type: 'array', fields: [
          { name: 'name', label: 'نام', type: 'text', required: true },
          { name: 'logo', label: 'آدرس لوگو', type: 'text', required: true },
        ] },
      ],
    },
    {
      type: 'collapsible', label: 'قیمت‌ها',
      fields: [
        { name: 'heading', label: 'تیتر', type: 'text', defaultValue: 'قیمت‌ها' },
        { name: 'subheading', label: 'زیرتیتر', type: 'text' },
        { name: 'tabPersonal', label: 'تب شخصی', type: 'text', defaultValue: 'شخصی' },
        { name: 'tabTeam', label: 'تب تیم', type: 'text', defaultValue: 'تیم' },
        { name: 'tabEnterprise', label: 'تب سازمان', type: 'text', defaultValue: 'سازمان' },
        { name: 'unit', label: 'واحد کنار قیمت', type: 'text', defaultValue: 'میلیون تومان / ماه' },
        {
          name: 'soon', label: 'تب‌های «به‌زودی»', type: 'group',
          admin: { description: 'تب‌های انتخاب‌شده به‌جای کارت‌های قیمت، این پیام را نشان می‌دهند. پلن‌ها حذف نمی‌شوند.' },
          fields: [
            { name: 'tabs', label: 'تب‌ها', type: 'select', hasMany: true, options: [{ label: 'تیم', value: 'team' }, { label: 'سازمان', value: 'enterprise' }] },
            { name: 'eyebrow', label: 'برچسب', type: 'text', defaultValue: 'به‌زودی' },
            { name: 'title', label: 'تیتر', type: 'text' },
            { name: 'text', label: 'متن', type: 'textarea' },
            { name: 'label', label: 'دکمه', type: 'text' },
            { name: 'href', label: 'لینک دکمه', type: 'text' },
          ],
        },
        {
          name: 'bar', label: 'نوار پایین', type: 'group',
          fields: [
            { name: 'figure', label: 'تصویر کوچک', type: 'upload', relationTo: 'media' },
            { name: 'text', label: 'متن', type: 'text' },
            { name: 'muted', label: 'ادامه‌ی کم‌رنگ', type: 'text' },
            { name: 'label', label: 'دکمه', type: 'text' },
            { name: 'href', label: 'لینک دکمه', type: 'text' },
          ],
        },
      ],
    },
  ],
}
