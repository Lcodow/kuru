// Page-section registry, in home-page order. Each section owns its own file.
import { HeroBlock } from './hero'
import { MessageBlock } from './message'
import { AiAccountBlock } from './aiAccount'
import { ManyBotsBlock } from './manyBots'
import { JobsBlock } from './jobs'
import { PricingBlock } from './pricing'
import { DownloadBlock } from './download'
import { GuidesBlock } from './guides'
import { FaqBlock } from './faq'
import type { Block, Field } from 'payload'
import { pageBlocks } from './pages'
import { mobileBlocks } from './mobile'

/** Every section can be limited to one device, so phones and desktops each get their own composition. */
const device: Field = {
  name: 'device', label: 'نمایش در', type: 'select', defaultValue: 'all',
  options: [{ label: 'همه', value: 'all' }, { label: 'فقط دسکتاپ', value: 'desktop' }, { label: 'فقط موبایل', value: 'mobile' }],
  admin: { position: 'sidebar' },
}
const withDevice = (b: Block): Block => (b.fields.some((f) => 'name' in f && f.name === 'device') ? b : { ...b, fields: [device, ...b.fields] })

export const allBlocks = [HeroBlock, MessageBlock, AiAccountBlock, ManyBotsBlock, JobsBlock, PricingBlock, DownloadBlock, GuidesBlock, FaqBlock, ...pageBlocks, ...mobileBlocks].map(withDevice)
