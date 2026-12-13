import type { CollectionConfig } from 'payload'
import { collectionHooks } from '../hooks/revalidate'

/** A pricing card (Grok Bot layout): name, price, billing line, button, checklist. Prices are in million toman. */
export const Plans: CollectionConfig = {
  slug: 'plans',
  hooks: collectionHooks,
  labels: { singular: 'پلن', plural: 'پلن‌ها' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'audience', 'price', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', label: 'نام', type: 'text', required: true },
    {
      name: 'audience', label: 'تب', type: 'select', required: true, defaultValue: 'personal',
      options: [{ label: 'شخصی', value: 'personal' }, { label: 'تیم', value: 'team' }, { label: 'سازمان', value: 'enterprise' }],
    },
    { name: 'order', label: 'ترتیب', type: 'number', defaultValue: 0 },
    { name: 'price', label: 'قیمت (میلیون تومان در ماه)', type: 'number', admin: { description: 'خالی بگذار تا «متن به‌جای قیمت» نمایش داده شود.' } },
    { name: 'priceNote', label: 'متن به‌جای قیمت', type: 'text' },
    { name: 'billing', label: 'خط زیر قیمت', type: 'text', defaultValue: 'پرداخت ماهانه' },
    { name: 'cta', label: 'متن دکمه', type: 'text', required: true },
    { name: 'ctaHref', label: 'لینک دکمه', type: 'text', defaultValue: 'https://app.kuru-bot.com' },
    { name: 'includesLabel', label: 'عنوان فهرست', type: 'text', defaultValue: 'شامل:' },
    { name: 'features', label: 'ویژگی‌ها', type: 'array', fields: [{ name: 'text', label: 'متن', type: 'text', required: true }] },
  ],
}
