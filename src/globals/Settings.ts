import type { GlobalConfig } from 'payload'
import { globalHooks } from '../hooks/revalidate'

/** Site-wide settings. */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'تنظیمات سایت',
  access: { read: () => true },
  hooks: globalHooks,
  fields: [
    {
      name: 'defaultTheme', label: 'تم پیش‌فرض', type: 'select', defaultValue: 'system', required: true,
      admin: { description: 'بازدیدکننده می‌تواند با دکمه‌ی بالای صفحه تم را عوض کند؛ انتخابش در مرورگرش ذخیره می‌شود.' },
      options: [{ label: 'مطابق دستگاه', value: 'system' }, { label: 'تیره', value: 'dark' }, { label: 'روشن', value: 'light' }],
    },
    {
      name: 'accents', label: 'رنگ‌های تم (هم‌تیمی‌ها)', type: 'array', minRows: 1,
      admin: { description: 'هر بار که سایت باز می‌شود یکی از این‌ها تصادفی انتخاب می‌شود: رنگش رنگ اصلی سایت می‌شود و کاراکترش در هیرو و بخش دوم می‌آید. کنتراست متن خودکار تنظیم می‌شود.' },
      fields: [
        { name: 'name', label: 'نام', type: 'text', required: true },
        { name: 'color', label: 'رنگ (hex)', type: 'text', required: true, validate: (v: unknown) => (typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v)) || 'یک رنگ hex شش‌رقمی مثل #4a95e3' },
        { name: 'avatar', label: 'آواتار گرد', type: 'upload', relationTo: 'media', required: true },
        { name: 'figure', label: 'کاراکتر کامل', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    {
      name: 'guide', label: 'برچسب‌های صفحه‌ی راهنما', type: 'group',
      admin: { description: 'متن‌های ثابت صفحه‌ی هر راهنما (/guides/...). {team} با نام تیم و {n} با عدد جایگزین می‌شود.' },
      fields: [
        { name: 'back', label: 'لینک بازگشت', type: 'text', defaultValue: 'همه‌ی راهنماها' },
        { name: 'team', label: 'برچسب تیم', type: 'text', defaultValue: 'تیم {team}' },
        { name: 'minutes', label: 'زمان مطالعه', type: 'text', defaultValue: '{n} دقیقه مطالعه' },
        { name: 'toc', label: 'عنوان فهرست', type: 'text', defaultValue: 'در این صفحه' },
        { name: 'helpTitle', label: 'عنوان کارت کناری', type: 'text', defaultValue: 'کورو برای تیم {team}' },
        { name: 'helpText', label: 'متن کارت کناری', type: 'textarea', defaultValue: 'هم‌تیمی‌های این راهنما را همین امروز در تیمت راه بینداز.' },
        { name: 'helpLink', label: 'دکمه‌ی کارت کناری', type: 'group', fields: [
          { name: 'label', label: 'متن', type: 'text', defaultValue: 'کورو برای تیم‌ها' },
          { name: 'href', label: 'لینک', type: 'text', defaultValue: '/teams' },
        ] },
        { name: 'moreHeading', label: 'عنوان راهنماهای دیگر', type: 'text', defaultValue: 'راهنماهای تیم‌های دیگر' },
        { name: 'read', label: 'متن لینک کارت', type: 'text', defaultValue: 'خواندن راهنما' },
      ],
    },
    { name: 'siteTitle', label: 'عنوان سایت', type: 'text', defaultValue: 'کورو — هم‌تیمی‌های هوش مصنوعی' },
    { name: 'siteDescription', label: 'توضیح سایت (سئو)', type: 'textarea' },
  ],
}
