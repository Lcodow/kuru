import type { CollectionConfig, GlobalConfig } from 'payload'
import { collectionHooks, globalHooks } from '../hooks/revalidate'
import { allBlocks } from '../blocks'
import { cta } from '../blocks/pages/shared'

export const Pages: CollectionConfig = {
  slug: 'pages',
  hooks: collectionHooks,
  labels: { singular: 'صفحه', plural: 'صفحه‌ها' },
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  fields: [
    { name: 'title', label: 'عنوان', type: 'text', required: true },
    { name: 'slug', label: 'نشانی (home = صفحه‌ی اصلی)', type: 'text', required: true, unique: true, index: true, defaultValue: 'home' },
    { name: 'description', label: 'توضیح سئو', type: 'textarea' },
    {
      name: 'comingSoon', label: 'به‌زودی', type: 'group',
      admin: { description: 'روشن باشد، به‌جای بخش‌ها صفحه‌ی «به‌زودی» نمایش داده می‌شود. بخش‌ها دست نمی‌خورند و با خاموش کردن برمی‌گردند.' },
      fields: [
        { name: 'enabled', label: 'نمایش صفحه‌ی به‌زودی', type: 'checkbox', defaultValue: false },
        { name: 'eyebrow', label: 'برچسب بالای تیتر', type: 'text', defaultValue: 'به‌زودی' },
        { name: 'title', label: 'تیتر', type: 'text' },
        { name: 'text', label: 'توضیح', type: 'textarea' },
        cta('primary', 'دکمه‌ی اصلی'),
        cta('secondary', 'دکمه‌ی دوم'),
        { name: 'note', label: 'یادداشت زیر دکمه‌ها', type: 'text' },
      ],
    },
    { name: 'layout', label: 'بخش‌ها', type: 'blocks', blocks: allBlocks },
  ],
}

const link = [
  { name: 'label', type: 'text' as const, required: true },
  { name: 'href', type: 'text' as const, required: true },
]

export const Header: GlobalConfig = {
  slug: 'header',
  hooks: globalHooks,
  label: 'منوی بالا',
  access: { read: () => true },
  fields: [
    { name: 'links', label: 'لینک‌ها', type: 'array', fields: link },
    { name: 'login', label: 'دکمه‌ی ورود', type: 'group', fields: link },
    { name: 'signup', label: 'دکمه‌ی ثبت‌نام', type: 'group', fields: link },
  ],
}

