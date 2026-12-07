import type { Field, GlobalConfig } from 'payload'
import { globalHooks } from '../hooks/revalidate'
import { LABELS } from '../labels/defaults'

/** Fixed interface labels (buttons, statuses, form fields, demo replies). Built from src/labels/defaults.ts. */
export const Labels: GlobalConfig = {
  slug: 'labels',
  label: 'برچسب‌های ثابت',
  access: { read: () => true },
  hooks: globalHooks,
  admin: { description: 'متن‌های کوچک رابط سایت. {n}، {team} و مانند آن‌ها با عدد یا نام جایگزین می‌شوند؛ آن‌ها را نگه دار.' },
  fields: [{
    type: 'tabs',
    tabs: Object.entries(LABELS).map(([name, g]) => ({
      name, label: g.label,
      fields: Object.entries(g.keys).map(([k, v]): Field => (v.length > 60 ? { name: k, label: v, type: 'textarea', defaultValue: v } : { name: k, label: v, type: 'text', defaultValue: v })),
    })),
  }],
}
