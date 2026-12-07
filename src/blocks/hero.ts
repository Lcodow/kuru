import type { Block } from 'payload'

const cta = (name: string, label: string) => ({
  name, label, type: 'group' as const,
  fields: [{ name: 'label', label: 'متن', type: 'text' as const }, { name: 'href', label: 'لینک', type: 'text' as const }],
})

/** Hero. The inline character is the visit's random agent (Settings → رنگ‌های تم). */
export const HeroBlock: Block = {
  slug: 'hero', labels: { singular: 'هیرو', plural: 'هیرو' },
  fields: [
    { name: 'before', label: 'تیتر، قبل از کاراکتر', type: 'text', defaultValue: 'بسپارش به' },
    { name: 'brand', label: 'تیتر، بعد از کاراکتر', type: 'text', defaultValue: 'کورو' },
    { name: 'text', label: 'متن', type: 'textarea' },
    { name: 'mobileText', label: 'متن موبایل (کوتاه)', type: 'textarea', admin: { description: 'روی گوشی به‌جای «متن» می‌آید. بخش داخل **…** پررنگ و سفید، بقیه خاکستری.' } },
    cta('primary', 'دکمه‌ی اصلی ({device} = دستگاه بازدیدکننده)'),
    cta('secondary', 'دکمه‌ی دوم'),
    { name: 'note', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
  ],
}
